/* EZ-AUTOBODY — clip and fastener types */

window.EZClips = (function () {
  "use strict";

  var CLIPS = [
    {
      id: "push-pin",
      name: "Push-Pin Retainer",
      alias: "plastic rivet",
      short: "Push pin",
      looks: "A plastic stem with a small pin in the middle. Push the pin in, and the stem grips the hole.",
      used: "Wheel well liners, splash shields, and the covers under the car.",
      tool: "Pin popper or a small flat trim tool. Clip pliers help too.",
      steps: [
        "Pry up the center pin a little. Stop when you feel it lift.",
        "Pull the center pin all the way out.",
        "Pull the outer body out of the hole.",
        "To put it back, set the body in the hole. Push the pin in until it clicks."
      ],
      watch: "Pry the pin, not the panel. Many of these break, so keep spares.",
      reuseLabel: "Replace if damaged",
      reuseKind: "replace",
      reuse: "Replace it if the pin is bent or the stem is cracked."
    },
    {
      id: "christmas-tree",
      name: "Christmas Tree Clip",
      alias: "fir tree clip",
      short: "Christmas tree",
      looks: "A ribbed stem shaped like a small tree, with a flat head on top. The ribs grip the hole.",
      used: "Door panels, interior trim, carpet, and some bumper covers.",
      tool: "Fork-style fastener remover, or a plastic trim tool.",
      steps: [
        "Slide the fork under the clip head.",
        "Pry up gently, a little at a time.",
        "Rock the tool side to side while you lift."
      ],
      watch: "Pry close to the clip, not in the middle of the panel.",
      reuseLabel: "Replace if worn",
      reuseKind: "replace",
      reuse: "Replace it if the ribs are worn or flattened."
    },
    {
      id: "screw-clip",
      name: "Screw-Type Push Clip",
      alias: "screw rivet",
      short: "Screw clip",
      looks: "A plastic clip with a screw head in the center. Turning the screw spreads the clip.",
      used: "Bumper covers, liners, and trim.",
      tool: "Phillips or flat screwdriver, and a small ratchet.",
      steps: [
        "Turn the center screw a few turns to the left. Do not take it all the way out.",
        "Pull the clip out.",
        "To put it back, push the clip in. Then turn the screw right until it is snug."
      ],
      watch: "Do not over-tighten. The plastic can strip.",
      reuseLabel: "Reuse if good",
      reuseKind: "reuse",
      reuse: "Reuse it if the threads are good."
    },
    {
      id: "door-panel-clip",
      name: "Door Panel Clip",
      alias: "trim retainer",
      short: "Door panel",
      looks: "A plastic or metal clip with flexible wings or tabs.",
      used: "Interior door panels, and pillar trim (the trim between the windows).",
      tool: "Door panel tool (a fork shape), and plastic trim wedges.",
      steps: [
        "Find the clip spots. Check a video for your car first.",
        "Slide the tool in at the edge, close to a clip.",
        "Pop it out with a sharp, firm pull. Do not bend it slowly."
      ],
      watch: "Work around the panel in order. Pulling from one side can crack the panel.",
      reuseLabel: "Replace if loose",
      reuseKind: "replace",
      reuse: "Replace broken or loose clips. Keep a box of mixed clips."
    },
    {
      id: "slider-tab",
      name: "Bumper Slider Tab",
      alias: "cover bracket",
      short: "Slider tab",
      looks: "A plastic bracket with a slot and a small locking tab.",
      used: "Where the bumper cover meets the fender.",
      tool: "Small flat screwdriver, and a trim tool.",
      steps: [
        "Find the small lock tab.",
        "Press the tab in with the small tool.",
        "Slide the bumper straight forward or back to free it."
      ],
      watch: "Do not force it. If it will not move, a tab is still locked.",
      reuseLabel: "Replace if cracked",
      reuseKind: "replace",
      reuse: "Replace it if the tab is cracked."
    },
    {
      id: "speed-nut",
      name: "Metal Speed Nut",
      alias: "U-nut or J-nut",
      short: "Speed nut",
      looks: "A thin metal clip that slides over the edge of a panel. It gives a screw something to bite.",
      used: "Holding screws on fenders, bumpers, and brackets.",
      tool: "Screwdriver, pliers, and a small pick.",
      steps: [
        "Take the screw out.",
        "Slide or lift the clip off the panel edge with a pick.",
        "Check that the new clip fits tight."
      ],
      watch: "Sharp edges. Wear gloves.",
      reuseLabel: "Replace if loose",
      reuseKind: "replace",
      reuse: "Replace it if it is bent, rusty, or loose."
    },
    {
      id: "bolts-torx",
      name: "Bolts and Torx Screws",
      alias: "hex head and star head",
      short: "Bolts and Torx",
      looks: "Bolts with a hex head, or a socket with a star shape cut into it.",
      used: "Fenders, hood hinges, and bumper reinforcements (the bar behind the cover).",
      tool: "Socket set, and Torx set.",
      steps: [
        "Pick the exact right size so you do not round it off.",
        "Push the tool in all the way.",
        "Turn slowly with steady pressure."
      ],
      watch: "A stripped bolt is a huge problem. Never use a size that is close enough.",
      reuseLabel: "Replace if damaged",
      reuseKind: "replace",
      reuse: "Replace it if the threads or the head are damaged."
    },
    {
      id: "adhesive-tape",
      name: "Adhesive Clips and Tape",
      alias: "glued trim and molding",
      short: "Tape and glue",
      looks: "Foam tape, or small glued tabs holding trim, moldings, and emblems.",
      used: "Trim, moldings, and emblems.",
      tool: "Fishing line or a plastic trim tool, a heat gun on low, and adhesive remover.",
      steps: [
        "Warm the area gently.",
        "Slide the line behind the trim and saw back and forth.",
        "Clean the leftover adhesive."
      ],
      watch: "Too much heat can hurt the paint or the plastic.",
      reuseLabel: "Replace the tape",
      reuseKind: "replace",
      reuse: "Always use new tape."
    }
  ];

  function find(id) {
    for (var i = 0; i < CLIPS.length; i++) {
      if (CLIPS[i].id === id) return CLIPS[i];
    }
    return null;
  }

  return {
    CLIPS: CLIPS,
    find: find
  };
})();
