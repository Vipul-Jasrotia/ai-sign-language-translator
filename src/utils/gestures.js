import * as fp from "fingerpose";

/* 👍 Thumbs Up */
export const ThumbsUpGesture = new fp.GestureDescription("thumbs_up");
ThumbsUpGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
ThumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalUp, 1.0);
ThumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpLeft, 0.75);
ThumbsUpGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalUpRight, 0.75);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  ThumbsUpGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  ThumbsUpGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.5);
}

/* 👎 Thumbs Down */
export const ThumbsDownGesture = new fp.GestureDescription("thumbs_down");
ThumbsDownGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
ThumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.VerticalDown, 1.0);
ThumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalDownLeft, 0.75);
ThumbsDownGesture.addDirection(fp.Finger.Thumb, fp.FingerDirection.DiagonalDownRight, 0.75);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  ThumbsDownGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
  ThumbsDownGesture.addCurl(finger, fp.FingerCurl.HalfCurl, 0.5);
}

/* ✌️ Victory */
export const VictoryGesture = new fp.GestureDescription("victory");
VictoryGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
VictoryGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.NoCurl, 1.0);
VictoryGesture.addDirection(fp.Finger.Index, fp.FingerDirection.VerticalUp, 1.0);
VictoryGesture.addDirection(fp.Finger.Middle, fp.FingerDirection.VerticalUp, 1.0);
for (let finger of [fp.Finger.Thumb, fp.Finger.Ring, fp.Finger.Pinky]) {
  VictoryGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* ✋ Stop (Open Palm) */
export const StopGesture = new fp.GestureDescription("stop");
for (let finger of fp.Finger.all) {
  StopGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
  StopGesture.addDirection(finger, fp.FingerDirection.VerticalUp, 1.0);
}

/* 👊 Fist */
export const FistGesture = new fp.GestureDescription("fist");
for (let finger of fp.Finger.all) {
  FistGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* ☝️ Pointing (Index Finger) */
export const PointGesture = new fp.GestureDescription("point");
PointGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  PointGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* 🤘 Rock Sign */
export const RockGesture = new fp.GestureDescription("rock");
RockGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
RockGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Thumb, fp.Finger.Middle, fp.Finger.Ring]) {
  RockGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* 🤙 Call Me */
export const CallMeGesture = new fp.GestureDescription("call_me");
CallMeGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
CallMeGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Index, fp.Finger.Middle, fp.Finger.Ring]) {
  CallMeGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* 👌 OK */
export const OkGesture = new fp.GestureDescription("ok");
OkGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
OkGesture.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring, fp.Finger.Pinky]) {
  OkGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

/* 🤞 Fingers Crossed */
export const FingersCrossedGesture = new fp.GestureDescription("fingers_crossed");
FingersCrossedGesture.addCurl(fp.Finger.Index, fp.FingerCurl.HalfCurl, 1.0);
FingersCrossedGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 1.0);
for (let finger of [fp.Finger.Thumb, fp.Finger.Ring, fp.Finger.Pinky]) {
  FingersCrossedGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

/* ✍️ Writing (Index Finger Up) */
export const WritingGesture = new fp.GestureDescription("writing");
WritingGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
WritingGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.HalfCurl, 1.0);
WritingGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.HalfCurl, 1.0);
WritingGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.FullCurl, 1.0);
WritingGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.FullCurl, 1.0);

/* 🖖 Vulcan Salute */
export const VulcanGesture = new fp.GestureDescription("vulcan");
VulcanGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
VulcanGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
VulcanGesture.addCurl(fp.Finger.Middle, fp.FingerCurl.FullCurl, 1.0);
VulcanGesture.addCurl(fp.Finger.Ring, fp.FingerCurl.NoCurl, 1.0);
VulcanGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);

/* 👋 Waving Hand */
export const WaveGesture = new fp.GestureDescription("wave");
for (let finger of fp.Finger.all) {
  WaveGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

/* ✊ Raised Fist */
export const RaisedFistGesture = new fp.GestureDescription("raised_fist");
for (let finger of fp.Finger.all) {
  RaisedFistGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* 🤟 I Love You (American Sign Language) */
export const ILYGesture = new fp.GestureDescription("ily");
ILYGesture.addCurl(fp.Finger.Thumb, fp.FingerCurl.NoCurl, 1.0);
ILYGesture.addCurl(fp.Finger.Index, fp.FingerCurl.NoCurl, 1.0);
ILYGesture.addCurl(fp.Finger.Pinky, fp.FingerCurl.NoCurl, 1.0);
for (let finger of [fp.Finger.Middle, fp.Finger.Ring]) {
  ILYGesture.addCurl(finger, fp.FingerCurl.FullCurl, 1.0);
}

/* 🤚 Raised Back Hand */
export const BackHandGesture = new fp.GestureDescription("back_hand");
for (let finger of fp.Finger.all) {
  BackHandGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

/* ✋ High Five */
export const HighFiveGesture = new fp.GestureDescription("high_five");
for (let finger of fp.Finger.all) {
  HighFiveGesture.addCurl(finger, fp.FingerCurl.NoCurl, 1.0);
}

export const knownGestures = [
  ThumbsUpGesture,
  ThumbsDownGesture,
  VictoryGesture,
  StopGesture,
  FistGesture,
  PointGesture,
  RockGesture,
  CallMeGesture,
  OkGesture,
  FingersCrossedGesture,
  WritingGesture,
  VulcanGesture,
  WaveGesture,
  RaisedFistGesture,
  ILYGesture,
  BackHandGesture,
  HighFiveGesture,
];
