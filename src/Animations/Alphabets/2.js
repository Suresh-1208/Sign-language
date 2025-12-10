export const TwoPose = (ref) => {
    let animations = [];

    // ✌️ Left hand (index + middle raised, ring + pinky folded)
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", -Math.PI/6, "-"]);   // raise index
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", -Math.PI/6, "-"]);  // raise middle
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", Math.PI/6, "+"]);     // fold ring
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", Math.PI/6, "+"]);    // fold pinky

    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", -Math.PI/8, "-"]);   // thumb relaxed
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", -Math.PI/8, "-"]);

    // Slight wrist/forearm adjustment
    animations.push(["mixamorigLeftHand", "rotation", "x", Math.PI/12, "+"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", -Math.PI/15, "-"]);

    ref.animations.push(animations);

    animations = [];

    // 👉 Reset back to neutral
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", 0, "+"]);
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", 0, "-"]);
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
