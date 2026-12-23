# Build the Bay Area land polygon for the site map.
# Input: coast.json (OpenStreetMap natural=coastline ways via Overpass, ODbL).
# Output: ../../land.js (SVG path), proj.json, map-preview.svg.
# Requires: pip install shapely
import json, math
from shapely.geometry import LineString, Polygon, box, Point
from shapely.ops import unary_union, polygonize, linemerge
from shapely.strtree import STRtree
d=json.load(open('coast.json'))
W,S,E,N=-122.64,37.69,-122.21,37.95
lines=[LineString([(p['lon'],p['lat']) for p in e['geometry']]) for e in d['elements'] if len(e['geometry'])>1]
B=box(W,S,E,N)
lines=[l.intersection(B) for l in lines]
segs=[]
for l in lines:
  if l.is_empty: continue
  if l.geom_type=='LineString': segs.append(l)
  else: segs+= [g for g in l.geoms if g.geom_type=='LineString']
allg=unary_union(segs+[B.exterior])
polys=list(polygonize(allg))
# directed segments for orientation test
dsegs=[]
for l in segs:
  c=list(l.coords)
  for a,b in zip(c,c[1:]): dsegs.append((a,b))
tree=STRtree([LineString([a,b]) for a,b in dsegs])
land=[]
for p in polys:
  if p.area<1e-7: continue
  rp=p.representative_point()
  i=tree.nearest(rp)
  (ax,ay),(bx,by)=dsegs[i]
  cr=(bx-ax)*(rp.y-ay)-(by-ay)*(rp.x-ax)
  if cr>0: land.append(p)  # left side = land
print(len(polys),len(land))
lat0=37.78; kx=math.cos(math.radians(lat0))
Wpx=1000; sc=Wpx/((E-W)*kx); Hpx=(N-S)*sc
def pt(x,y): return ((x-W)*kx*sc,(N-y)*sc)
def path(poly):
  s=''
  poly=poly.simplify(0.00025)
  for ring in [poly.exterior]+list(poly.interiors):
    c=[pt(x,y) for x,y in ring.coords]
    s+='M'+' L'.join('%.1f,%.1f'%q for q in c)+'Z'
  return s
out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d"><rect width="100%%" height="100%%" fill="#2f6f73"/><path fill="#efe4cc" stroke="#1e2a2e" stroke-width="1.2" d="%s"/></svg>'%(Wpx,round(Hpx),''.join(path(p) for p in land))
open('map-preview.svg','w').write(out)
json.dump({'W':W,'S':S,'E':E,'N':N,'kx':kx,'sc':sc,'w':Wpx,'h':round(Hpx)},open('proj.json','w'))
open('../../land.js','w').write('window.HTBW_LAND="'+''.join(path(p) for p in land)+'";\n')
print(len(out), round(Hpx))
