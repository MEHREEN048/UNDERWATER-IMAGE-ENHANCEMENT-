// Title and visual observation for every image, written after looking at the
// original and enhanced versions. The key is the image file name.
// "limit: true" marks images where the result has a visible weakness.

export const imageNotes = {
  // Dataset 1: UODD
  "002514": { title: "Starfish between rocks", note: "The starfish shows its blue arms and orange center again, and the thin urchin spines are easier to see against the rock." },
  "002588": { title: "Three starfish", note: "All three starfish stand out from the sand. The motion blur at the picture edges remains, because sharpening cannot undo blur." },
  "003220": { title: "Sloping seabed, bright water", note: "The sea urchins on the slope are much clearer. The overexposed corner turned slightly pink, because its color was already lost in the original.", limit: true },
  "003507": { title: "Rock face with striped animal", note: "The rock texture is crisp and the blue striped animal in the center is now easy to notice." },
  "003753": { title: "Flat sand and low rock", note: "A nearly single-color green picture now separates into gray rock, brown sand and a small starfish on the left." },
  "004134": { title: "Hazy rocky slope", note: "The sea urchin and near rocks are clear. The far rocks improve only a little, because very little detail reached the camera." },
  "004311": { title: "Rocks under deep green water", note: "Rocks and urchins are easier to separate. The plain water area shows faint blocks from the original JPG compression.", limit: true },
  "004319": { title: "Stacked flat rocks", note: "The gaps between the rocks are visible and the green layer is gone. The picture is still soft, because the original is blurred." },
  "004476": { title: "Pointed rock with urchins", note: "White and brown patches on the rock are separated clearly and the urchins have strong outlines." },
  "004542": { title: "Boulders with bright water", note: "Detail appears in the dark lower rocks, while the bright water in the corner stays under control." },

  // Dataset 2: UTDAC2020
  "000904": { title: "Seabed with scallop and robot part", note: "The scallop and the shells on the sand are clearly visible, and the robot part returns from lime green to yellow." },
  "001262": { title: "Sea urchins and sea cucumbers", note: "One of the best results: spines, shells and sea cucumbers that were hidden in yellow-green water are now separate objects." },
  "001413": { title: "Stony slope in green haze", note: "Stones become visible much further up the slope and the rock texture in front is clear." },
  "001610": { title: "Very hazy slope", note: "This is one of the haziest pictures. The slope and stones become visible, but the distance stays soft and a little grainy.", limit: true },
  "001711": { title: "Pebbles, shells and urchins", note: "The strongest color recovery: pebbles, a pink shell and brown stones can be told apart after the green layer is removed." },
  "002129": { title: "Dark rock shelf", note: "The rock edges are clearer, but the dark shadows still look slightly red. It shows the limit of using one setting for all images.", limit: true },
  "005333": { title: "Broken rocks", note: "The haze is removed well, and every rock has a clear edge and natural gray color." },
  "005725": { title: "Large boulder", note: "The boulder shows brown and light pink-gray tones, and the water behind it changes from green to blue." },
  "006378": { title: "Chain and metal frame", note: "Chain links and the sea cucumber near the frame are easier to see, and the round object separates from the water behind it." },
  "006467": { title: "Rocks with green algae", note: "The rocks turn gray while the algae stay green, so real green was kept and only the color cast was removed." },

  // Dataset 3: RUOD
  "003979": { title: "Large fish and divers", note: "A difficult case. The original has almost no red, so the water turned purple. The fish and rocks have more detail, but the color is not natural.", limit: true },
  "005367": { title: "Lionfish beside a wall", note: "The original was already good. Fusion adds detail in the dark wall and keeps the lionfish stripes natural." },
  "006547": { title: "Turtle and diver over coral", note: "The dark reef and the diver are brighter, while the light turtle is not overexposed." },
  "007458": { title: "Striped fish on a coral slope", note: "Coral on the far slope is clearer and the open water stays blue, thanks to the gentle color correction." },
  "007621": { title: "Cuttlefish on the seabed", note: "The turquoise layer is reduced and the coral on the right shows red and brown. The cuttlefish looks a little too pink." },
  "009608": { title: "Fish group at the reef", note: "The strong cyan tint is reduced and the fish stand out more from the coral." },
  "011272": { title: "Cuttlefish over a reef", note: "The coral changes from blue to brown-gray and the skin pattern of the cuttlefish is clearer." },
  "013070": { title: "Turtle following a diver", note: "The turtle shell has warmer tones and the sand is easier to see. The water has a slight violet tint." },
  "013866": { title: "Group of turtles", note: "The turquoise water becomes neutral and the shell patterns are sharper." },
  "013993": { title: "Turtle against the light", note: "The shaded side of the turtle shows more detail and the green tint of the water is reduced." },
};
