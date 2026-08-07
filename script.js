function showPerspective() {

    const thought = document.getElementById("thought").value.trim();

    if (thought === "") {
        alert("Write something first.");
        return;
    }

    document.getElementById("thoughtDisplay").textContent =
        `"${thought}"`;

    document.getElementById("perspectiveText").textContent =
        generatePerspective(thought);

    document.getElementById("result").classList.remove("hidden");
}


function generatePerspective(thought) {

    const lowerThought = thought.toLowerCase();

    if (
        lowerThought.includes("behind") ||
        lowerThought.includes("failure") ||
        lowerThought.includes("failing")
    ) {
        return "Your timeline isn't a competition. Someone else's progress doesn't mean you're falling behind.";
    }

    if (
        lowerThought.includes("hate myself") ||
        lowerThought.includes("ugly") ||
        lowerThought.includes("not good enough")
    ) {
        return "Being disappointed with yourself is different from being worthless. One difficult moment doesn't define your value.";
    }

    if (
        lowerThought.includes("everyone") ||
        lowerThought.includes("nobody") ||
        lowerThought.includes("alone")
    ) {
        return "Words like 'everyone' and 'nobody' can make a difficult moment feel absolute. Try looking for the exceptions.";
    }

    if (
        lowerThought.includes("can't") ||
        lowerThought.includes("impossible")
    ) {
        return "Instead of asking whether you can do everything, ask what the smallest possible next step looks like.";
    }

    return "You don't have to immediately solve this thought. Try separating what you know happened from what your mind is predicting.";
}
