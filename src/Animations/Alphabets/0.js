export const ZeroPose = (ref) => {
    let animations = [];

    // ✋ Left hand ("0" = thumb + index making circle, others extended)
    // Curl index towards thumb
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", Math.PI/4, "+"]);
    animations.push(["mixamorigLeftHandIndex2", "rotation", "y", Math.PI/4, "+"]);
    animations.push(["mixamorigLeftHandIndex3", "rotation", "y", Math.PI/4, "+"]);

    // Curl thumb inward to meet index
    animations.push(["mixamorigLeftHandThumb1", "rotation", "z", -Math.PI/5, "-"]);
    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", Math.PI/6, "+"]);
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", Math.PI/6, "+"]);

    // Keep middle, ring, pinky extended
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", -Math.PI/12, "-"]);
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", -Math.PI/12, "-"]);
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", -Math.PI/12, "-"]);

    // Wrist slight tilt for clarity
    animations.push(["mixamorigLeftHand", "rotation", "x", Math.PI/18, "+"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", -Math.PI/22, "-"]);

    ref.animations.push(animations);

    animations = [];

    // 👉 Reset to neutral
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", 0, "-"]);
    animations.push(["mixamorigLeftHandIndex2", "rotation", "y", 0, "-"]);
    animations.push(["mixamorigLeftHandIndex3", "rotation", "y", 0, "-"]);

    animations.push(["mixamorigLeftHandThumb1", "rotation", "z", 0, "+"]);
    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", 0, "-"]);
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", 0, "-"]);

    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", 0, "+"]);

    animations.push(["mixamorigLeftHand", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", 0, "+"]);

    ref.animations.push(animations);

    if (ref.pending === false) {
        ref.pending = true;
        ref.animate();
    }
};
