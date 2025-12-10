export const ThreePose = (ref) => {
    let animations = [];

    // ✋ Left hand (index + middle + ring raised, pinky folded)
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", -Math.PI/6, "-"]);   // raise index
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", -Math.PI/6, "-"]);  // raise middle
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", -Math.PI/6, "-"]);    // raise ring
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", Math.PI/6, "+"]);    // fold pinky

    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", -Math.PI/10, "-"]);  // thumb relaxed outward
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", -Math.PI/10, "-"]);

    // Slight wrist/forearm adjustment
    animations.push(["mixamorigLeftHand", "rotation", "x", Math.PI/15, "+"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", -Math.PI/18, "-"]);

    ref.animations.push(animations);

    animations = [];

    // 👉 Reset back to neutral
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", 0, "-"]);

    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", 0, "+"]);

    animations.push(["mixamorigLeftHand", "rotation", "x", 0, "-"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", 0, "+"]);

    ref.animations.push(animations);

    if (ref.pending === false) {
        ref.pending = true;
        ref.animate();
    }
};
