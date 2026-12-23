import { DynamoDBClient, QueryCommand, UpdateItemCommand, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { createHash, randomBytes } from "node:crypto";
const db = new DynamoDBClient({}), T = process.env.TABLE, SALT = process.env.SALT || "htbw";
const IDS = new Set(["gravity-car","bay-model","bridge-painter","vts","fireboat","troubleman","ferry-captain","fortune-cookie"]);
const res = (code, body) => ({ statusCode: code, headers: {"content-type":"application/json","cache-control":"no-store"}, body: JSON.stringify(body) });
async function counts(){
  const r = await db.send(new QueryCommand({TableName:T, KeyConditionExpression:"pk = :p", ExpressionAttributeValues:{":p":{S:"votes"}}}));
  const c = {}; for (const i of r.Items||[]) c[i.sk.S] = Number(i.c?.N||0); return c;
}
async function throttle(ip, kind, max){
  const day = new Date().toISOString().slice(0,10);
  const h = createHash("sha256").update(SALT+ip).digest("hex").slice(0,20);
  const r = await db.send(new UpdateItemCommand({TableName:T, Key:{pk:{S:"ip#"+h}, sk:{S:kind+"#"+day}}, UpdateExpression:"ADD c :one", ExpressionAttributeValues:{":one":{N:"1"}}, ReturnValues:"UPDATED_NEW"}));
  return { over: Number(r.Attributes.c.N) > max, h };
}
export const handler = async (event) => {
  const method = event.requestContext?.http?.method || "GET";
  if (method === "OPTIONS") return res(204, {});
  if (method === "GET") return res(200, {counts: await counts()});
  if (method !== "POST") return res(405, {error:"method"});
  let b; try { b = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body||"","base64").toString() : (event.body||"{}")); } catch { return res(400,{error:"json"}); }
  const ip = event.requestContext?.http?.sourceIp || "?";
  if (typeof b.id === "string") {
    if (!IDS.has(b.id)) return res(400, {error:"id"});
    const t = await throttle(ip, "vote", 5);
    if (!t.over) await db.send(new UpdateItemCommand({TableName:T, Key:{pk:{S:"votes"}, sk:{S:b.id}}, UpdateExpression:"ADD c :one", ExpressionAttributeValues:{":one":{N:"1"}}}));
    return res(200, {counts: await counts()});
  }
  if (typeof b.suggest === "string") {
    const txt = b.suggest.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,120);
    if (txt.length < 2) return res(400, {error:"short"});
    const t = await throttle(ip, "suggest", 10);
    if (t.over) return res(429, {error:"slow down"});
    const now = new Date().toISOString();
    await db.send(new PutItemCommand({TableName:T, Item:{pk:{S:"suggest"}, sk:{S:now+"#"+randomBytes(3).toString("hex")}, text:{S:txt}, ip:{S:t.h}, ua:{S:String(event.headers?.["user-agent"]||"").slice(0,200)}}}));
    return res(200, {ok:true});
  }
  return res(400, {error:"body"});
};
