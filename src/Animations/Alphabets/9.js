export const NinePose = (ref) => {
    let animations = [];

    // ✋ Left hand (thumb + ring + pinky extended, index + middle folded)
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", Math.PI/6, "+"]);   // fold index
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", Math.PI/6, "+"]);  // fold middle
    animations.push(["mixamorigLeftHandRing1", "rotation", "y", -Math.PI/6, "-"]);   // extend ring
    animations.push(["mixamorigLeftHandPinky1", "rotation", "y", -Math.PI/6, "-"]);  // extend pinky

    animations.push(["mixamorigLeftHandThumb2", "rotation", "y", -Math.PI/6, "-"]);  // extend thumb outward
    animations.push(["mixamorigLeftHandThumb3", "rotation", "y", -Math.PI/6, "-"]);

    // Small wrist/forearm tweak for clarity
    animations.push(["mixamorigLeftHand", "rotation", "x", Math.PI/22, "+"]);
    animations.push(["mixamorigLeftForeArm", "rotation", "z", -Math.PI/22, "-"]);

    ref.animations.push(animations);

    animations = [];

    // 👉 Reset back to neutral
    animations.push(["mixamorigLeftHandIndex1", "rotation", "y", 0, "-"]);
    animations.push(["mixamorigLeftHandMiddle1", "rotation", "y", 0, "-"]);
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
