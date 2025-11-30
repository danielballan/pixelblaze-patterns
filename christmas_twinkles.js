/*
  Christmas twinkles
  
  Adapted from the built-in 'Color twinkles' with input from Claude
*/
// Hardcoded list of hue values (0-1 range)
var colors = [
  0.005,   // Red
  0.338,   // Green
]
export function beforeRender(delta) {
  t1 = time(.50) * PI2 
  t2 = time(.15) * PI2 // 3.33 times faster than t1
}
export function render(index) {
  /*
    Choose a color from the list based on the pixel index.
    Using floor() with a pseudo-random function to pick consistently
    per pixel while appearing random.
  */
  var colorIndex = floor((sin(index * 12.9898) * 43758.5453) % colors.length)
  if (colorIndex < 0) colorIndex += colors.length // Handle negative modulo
  h = colors[colorIndex]
  
  // Determine if this pixel should be white (1/3 of the time)
  var randVal = (sin(index * 78.233) * 43758.5453) % 1
  if (randVal < 0) randVal += 1
  s = randVal < 0.333 ? 0 : 1  // 1/3 white, 2/3 colored
  
  // It takes some minor algebra to work out sin() vs wave(). See the docs.
  v = wave(index / 3 / PI2 + sin(index / 2 + t2))
  v = v * v * v * v // Gamma correction
  
  /*
    The following ternary operator translates to, "If v is greater than 0.1, let
    it stand. If it's a low intensity, say, below 0.1, squelch it's brightness 
    value to zero." It's equivalent to:
    
      if (v <= .1) v = 0
    It acts as a gate, establishing a threshold that values need to exceed in
    order to be displayed. For more twinkles, try a higher threshold.
  */
  v = v > .1 ? v : 0
  
  hsv(h, s, v)
}
