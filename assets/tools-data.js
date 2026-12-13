/* EZ-AUTOBODY — the tools a panel job needs */

window.EZTools = (function () {
  "use strict";

  var TOOLS = [
    {
      id: "safety-glasses",
      name: "Safety glasses",
      group: "safety",
      need: "must",
      does: "Keeps clips, rust, and fluid out of your eyes.",
      where: "Every job, from the first bolt to the last.",
      tip: "Wear them under the car too. Rust falls when you bump a bracket."
    },
    {
      id: "gloves",
      name: "Gloves",
      group: "safety",
      need: "must",
      does: "Protects your hands from sharp edges, sealer, and adhesive remover.",
      where: "Every job. Change them when they get slick.",
      tip: "Nitrile gloves hold up to solvent better than vinyl gloves."
    },
    {
      id: "work-light",
      name: "Work light",
      group: "safety",
      need: "must",
      does: "Lights the wheel well, the door jamb, and the space under the bumper.",
      where: "Any spot your shop light cannot reach.",
      tip: "A light that clips to your hat keeps both hands free."
    },
    {
      id: "socket-set",
      name: "Socket set",
      group: "hand",
      need: "must",
      does: "Turns the bolts and nuts that hold a panel on the car.",
      where: "Bumpers, fenders, hinges, and brackets.",
      tip: "Use 1/4 inch drive for small trim bolts and 3/8 inch drive for hinge bolts. Pick a size that fits tight."
    },
    {
      id: "torx-set",
      name: "Torx bit set",
      group: "hand",
      need: "must",
      does: "Fits bolts with a star-shaped head.",
      where: "Door jambs, hinges, and bumper brackets on many cars.",
      tip: "Press down hard before you turn. A bit that slips can round out the head."
    },
    {
      id: "extensions",
      name: "Extensions and swivel",
      group: "hand",
      need: "must",
      does: "Reaches bolts behind the bumper cover and inside the fender.",
      where: "Under the bumper, behind the liner, and along the frame.",
      tip: "A wobble extension with a swivel gives you a straight shot at a bolt you cannot see."
    },
    {
      id: "torque-wrench",
      name: "Torque wrench",
      group: "hand",
      need: "must",
      does: "Tightens hinge and bracket bolts to the OEM spec.",
      where: "Hood and door hinges, and bumper brackets.",
      tip: "OEM means the car maker's own number. Tighten in steps, not all at once."
    },
    {
      id: "trim-tool",
      name: "Trim tool",
      group: "hand",
      need: "must",
      does: "A plastic pry bar. It pops clips loose without scratching paint.",
      where: "Door panels, liners, and bumper covers.",
      tip: "Plastic, not metal. A metal bar leaves a mark in the paint that will not come out."
    },
    {
      id: "clip-pliers",
      name: "Clip pliers",
      group: "hand",
      need: "must",
      does: "Grabs a clip so it comes out in one piece.",
      where: "Inside wheel wells, along the bumper edge, and under the dash.",
      tip: "Grab the clip, then wiggle. Do not crush it against the panel."
    },
    {
      id: "pin-popper",
      name: "Pin popper",
      group: "hand",
      need: "must",
      does: "Pushes the center pin out of a push-pin retainer.",
      where: "Splash shields, wheel well liners, and under-car covers.",
      tip: "A popper made for the pin size saves the clip. A screwdriver often breaks it."
    },
    {
      id: "screwdriver",
      name: "Flat screwdriver",
      group: "hand",
      need: "must",
      does: "Pries small caps, plugs, and trim covers.",
      where: "Fog light plugs, wire clips, and screw-type push clips.",
      tip: "Never use it as a pry bar on paint or on a panel edge."
    },
    {
      id: "pliers-pick",
      name: "Pliers and a small pick",
      group: "hand",
      need: "must",
      does: "Pulls speed nuts, wire clips, and small connectors.",
      where: "Fender edges, bumper brackets, and light plugs.",
      tip: "A pick with a bent tip reaches a wire clip you cannot pinch with pliers."
    },
    {
      id: "magnetic-tray",
      name: "Magnetic tray",
      group: "hand",
      need: "must",
      does: "Holds bolts so they do not roll away.",
      where: "Under the car and on the bench.",
      tip: "Keep one tray per panel. Then you know which bolt goes where."
    },
    {
      id: "gap-gauge",
      name: "Gap gauge",
      group: "hand",
      need: "must",
      does: "Checks the space between two panels.",
      where: "After you hang a hood, a door, a fender, or a bumper.",
      tip: "No gauge? Two stacked playing cards make a rough check."
    },
    {
      id: "marker-tape",
      name: "Marker and painter's tape",
      group: "hand",
      need: "must",
      does: "Marks the hinge spot and protects an edge.",
      where: "Hinges, door edges, and fender edges.",
      tip: "Trace before you loosen. Then line the bolts up with your line."
    },
    {
      id: "bags-labels",
      name: "Bags and labels",
      group: "hand",
      need: "must",
      does: "Keeps the hardware with the panel it came from.",
      where: "Every job.",
      tip: "Write the panel name and the date on the bag."
    },
    {
      id: "door-jack",
      name: "Door lifting jack",
      group: "nice",
      need: "nice",
      does: "Holds a door or hood while you pull the hinge bolts.",
      where: "Doors, hoods, and liftgates.",
      tip: "Pad the saddle. A hard saddle can dent a door edge."
    },
    {
      id: "heat-gun",
      name: "Heat gun on low",
      group: "nice",
      need: "nice",
      does: "Softens tape, trim, and cold plastic.",
      where: "Adhesive trim, emblems, and stiff clips.",
      tip: "Keep it moving on low. Too much heat hurts paint and plastic."
    },
    {
      id: "adhesive-kit",
      name: "Adhesive remover and fishing line",
      group: "nice",
      need: "nice",
      does: "Takes off glued trim, moldings, and emblems.",
      where: "Door moldings, badges, and taped trim.",
      tip: "Test the remover on a hidden spot first."
    },
    {
      id: "rivet-tool",
      name: "Plastic rivet tool",
      group: "nice",
      need: "nice",
      does: "Sets a new plastic rivet where the old one came out.",
      where: "Bumper covers and liners that use plastic rivets.",
      tip: "Buy rivets in the size your car uses. One that is too small will pull out."
    }
  ];

  function find(id) {
    for (var i = 0; i < TOOLS.length; i++) {
      if (TOOLS[i].id === id) return TOOLS[i];
    }
    return null;
  }

  return {
    TOOLS: TOOLS,
    find: find
  };
})();
