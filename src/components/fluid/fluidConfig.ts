export const fluidConfig = {
  background: "#F7F7F7", // also set for `html.fluid-page` in globals.css
  resolution: 0.2, // simulation size as a share of the viewport
  mouseForce: 70,
  brushRadius: 0.07, // share of the viewport width
  dissipation: 0.98,
  // share of last step's pressure carried over. Keep under 0.5: with one Jacobi
  // pass, more than that feeds a fine checkerboard that never fades.
  pressureRetention: 0.45,
  distortion: 0.003,
  blur: 15,
  lighten: 1.25,
  lightenMix: 0.75,
  grain: 0.07,
};
