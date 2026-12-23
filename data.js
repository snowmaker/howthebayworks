// How the Bay Works: all site content (jobs, real-job facts, vote options).
window.HTBW = {
  // Map projection (must match tools/map/proj.json)
  proj: {W:-122.64, S:37.69, E:-122.21, N:37.95, kx:0.7903689091542487, sc:2942.3998950532336, w:1000, h:765},
  jobs: [
    { slug:"road-zipper", n:1, title:"Road Zipper", where:"Golden Gate Bridge", lat:37.8199, lon:-122.4783,
      employer:"Golden Gate Bridge, Highway & Transportation District",
      hook:"Move a concrete wall across the Golden Gate Bridge while traffic does 45 on both sides of you.",
      facts:[
        "A two-person crew drives a 30-ton, 58-foot \"zipper truck\" that picks up the concrete median and sets it down about ten feet over, while still rolling forward.",
        "On weekday mornings the bridge gets four lanes into San Francisco. In the evening it flips to four lanes out. One lane change takes about 30 minutes.",
        "Before the barrier went in, in 2015, the only thing between oncoming lanes was a row of plastic tubes."
      ],
      play:"https://sfroadzipper.com/", desktop:false, astra:null },
    { slug:"cargo-crane", n:2, title:"Cargo Crane", where:"Port of Oakland", lat:37.7975, lon:-122.3185,
      employer:"Port of Oakland · ILWU Local 10",
      hook:"Unload a container ship from a glass cab hanging over the water. The box swings. It always swings.",
      facts:[
        "Operators sit in a cab more than 100 feet up, with a glass floor, looking straight down between their legs at the box.",
        "The cab rides a trolley out over the ship. Every start and stop sets the container swinging on its cables, and the operator has to cancel the swing before landing.",
        "Oakland's newest cranes, installed in 2026, stand more than 440 feet tall, about as high as a 40-story building."
      ],
      play:"https://cargocraneoperator.com/", desktop:false, astra:null },
    { slug:"presort", n:3, title:"Presort", where:"Recology, Pier 96", lat:37.7445, lon:-122.3770,
      employer:"Recology San Francisco",
      hook:"Everything San Francisco puts in its blue bin rolls past you on a belt. Pull out what doesn't belong.",
      facts:[
        "San Francisco's blue-bin recycling is sorted at Recology's Recycle Central on Pier 96.",
        "Human sorters stand at the front of the line, pulling out what would jam or wreck the machines downstream.",
        "Lithium batteries are the nightmare item: crushed in the wrong bin, they start fires."
      ],
      play:"https://recyclingsorter.com/", desktop:false, astra:null },
    { slug:"grip-school", n:4, title:"Grip School", where:"Hyde Street, Russian Hill", lat:37.8030, lon:-122.4196,
      employer:"SFMTA · Muni Cable Car Division",
      hook:"A cable car has no engine. You have a lever, a steel rope, and a 21% hill. Pass Muni's grip exam.",
      facts:[
        "A steel cable under the street runs nonstop at 9.5 mph. The gripman's lever clamps onto it, and that's the only thing pulling the car.",
        "At set spots the gripman has to let go of the cable completely, or the car will snag a crossing line.",
        "Only about 1 in 5 trainees passes Muni's gripman course."
      ],
      play:"https://cablecardriver.com/", desktop:false, astra:null },
    { slug:"bay-pilot", n:5, title:"Bay Pilot", where:"The Golden Gate", lat:37.8040, lon:-122.5400,
      employer:"San Francisco Bar Pilots",
      hook:"Take the helm of a ship a quarter-mile long. It turns about 30 seconds after you ask it to.",
      facts:[
        "Big ships entering the Golden Gate are required by law to take a local pilot aboard, often by climbing a rope ladder up the hull at sea.",
        "The San Francisco Bar Pilots have been guiding ships through the Gate since the Gold Rush.",
        "Tide in the Gate can run faster than a person walks, pushing a ship sideways toward the bridge towers."
      ],
      play:"https://cargoshipcaptain.com/", desktop:false, astra:null },
    { slug:"under-the-street", n:6, title:"Under the Street", where:"Downtown San Francisco", lat:37.7930, lon:-122.4010,
      employer:"Utility crews · USA North 811",
      hook:"Dig a trench through a downtown street without hitting the gas line. The paint marks are only roughly right.",
      facts:[
        "Before anyone digs, utilities spray-paint what's below: red for power, yellow for gas, blue for water, green for sewer, orange for telecom.",
        "California law treats 24 inches on either side of a mark as the tolerance zone, where you dig carefully, often by hand or by vacuum.",
        "Gold Rush ships abandoned in 1849 are buried under downtown streets that used to be the bay."
      ],
      play:"https://underthestreetsf.com/", desktop:true, astra:null }
  ],
  // Vote on the next job. Ghost pins on the map.
  next: [
    { id:"gravity-car", title:"Gravity Car Brakeman", where:"Mt. Tamalpais", lat:37.9235, lon:-122.5965,
      blurb:"Ride the old Mt. Tam railway's gravity cars down the mountain with only brakes. Gravity does the rest." },
    { id:"bay-model", title:"Tide Maker", where:"Bay Model, Sausalito", lat:37.8645, lon:-122.4925,
      blurb:"Run the Army Corps' giant hydraulic model of the entire Bay, a whole day's tides in about 15 minutes." },
    { id:"bridge-painter", title:"Bridge Painter", where:"Golden Gate Bridge", lat:37.8270, lon:-122.4795,
      blurb:"Keep the bridge International Orange, 700 feet up, in the wind." },
    { id:"vts", title:"Bay Traffic Controller", where:"Coast Guard VTS, Yerba Buena Island", lat:37.8110, lon:-122.3640,
      blurb:"Air traffic control, but for ships. Everything moving on the Bay, on one radar screen." },
    { id:"fireboat", title:"Fireboat Crew", where:"SFFD, Pier 22½", lat:37.7895, lon:-122.3875,
      blurb:"Pump the Bay itself onto a waterfront fire." },
    { id:"troubleman", title:"Storm-Night Troubleman", where:"East Bay hills", lat:37.8600, lon:-122.2350,
      blurb:"Wind's down, trees are down, 40,000 homes are dark. Find the fault and get the lights on." },
    { id:"ferry-captain", title:"Ferry Captain", where:"Ferry Building", lat:37.7955, lon:-122.3925,
      blurb:"Dock a commuter ferry against the tide, on time, with 400 people watching." },
    { id:"fortune-cookie", title:"Fortune Cookie Folder", where:"Ross Alley, Chinatown", lat:37.7955, lon:-122.4072,
      blurb:"Fold hot cookies by hand before they set. You have seconds per cookie." }
  ],
  look: "thumbs", // "thumbs" = gameplay thumbnails + hover clips; "" = WPA posters
  // URL of the vote / write-in backend (see backend/vote). Empty = votes are kept
  // in localStorage only and write-ins are disabled.
  voteApi: ""
};
