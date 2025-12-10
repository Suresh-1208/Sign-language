export const FivePose = (ref) => {
    let animations = [];

    // ✋ Left hand (all fingers raised, open palm)
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", -Math.PI/6, "-"]);   // raise index
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", -Math.PI/6, "-"]);  // raise middle
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", -Math.PI/6, "-"]);    // raise ring
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", -Math.PI/6, "-"]);   // raise pinky

    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", -Math.PI/6, "-"]);   // thumb extended outward
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", -Math.PI/6, "-"]);

    // Slight wrist/forearm adjustment to look natural
    animations.push(["mixamorigLeftHand", "rotation", "x", Math.PI/24, "+"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", -Math.PI/24, "-"]);

    ref.animations.push(animations);

    animations = [];

    // 👉 Reset back to neutral
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", 0, "+"]);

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
