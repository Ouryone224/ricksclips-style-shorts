import { Config } from "@remotion/cli/config";
// WebGL in headless Chrome: "angle" works on most Windows/Mac machines; try "swangle" or "egl" if renders come out black.
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
