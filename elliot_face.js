// Elliot Face v8 - real random coin, dice, 8-Ball and jokes
let eventLoop = require("event_loop");
let gui = require("gui");
let dialogView = require("gui/dialog");
let submenuView = require("gui/submenu");
let notify = require("notification");
let math = require("math");
let views = {
    main: dialogView.makeWith({ header: "Elliot", text: "^   ^\n  _\nHi Ethan!", left: "Joke", center: "Task", right: "Bye" }),
    menu: submenuView.makeWith({ header: "Pick a task" }, ["Coin flip", "Dice roll", "Magic 8-Ball", "Back"])
};
eventLoop.subscribe(views.main.input, function (_sub, button, gui, views) {
    if (button === "left") {
        let pick = math.floor(math.random() * 4);
        if (pick === 0) { views.main.set("text", "Domain Expansion:\nRickroll!"); }
        if (pick === 1) { views.main.set("text", "Why did Pirmor\ncross the road?\nTo level up!"); }
        if (pick === 2) { views.main.set("text", "Blue hood gang\nforever!"); }
        if (pick === 3) { views.main.set("text", "I live in a\nFlipper now bro"); }
        notify.success();
    }
    if (button === "center") {
        gui.viewDispatcher.switchTo(views.menu);
    }
    if (button === "right") {
        eventLoop.stop();
    }
    return [gui, views];
}, gui, views);
eventLoop.subscribe(views.menu.chosen, function (_sub, index, gui, views) {
    if (index === 0) {
        let coin = math.floor(math.random() * 2);
        if (coin === 0) { views.main.set("text", "Coin flip:\nHEADS"); }
        if (coin === 1) { views.main.set("text", "Coin flip:\nTAILS"); }
    }
    if (index === 1) {
        let roll = math.floor(math.random() * 6);
        if (roll === 0) { views.main.set("text", "Dice roll:\n1"); }
        if (roll === 1) { views.main.set("text", "Dice roll:\n2"); }
        if (roll === 2) { views.main.set("text", "Dice roll:\n3"); }
        if (roll === 3) { views.main.set("text", "Dice roll:\n4"); }
        if (roll === 4) { views.main.set("text", "Dice roll:\n5"); }
        if (roll === 5) { views.main.set("text", "Dice roll:\n6"); }
    }
    if (index === 2) {
        let pick = math.floor(math.random() * 6);
        if (pick === 0) { views.main.set("text", "8-Ball:\nYes bro"); }
        if (pick === 1) { views.main.set("text", "8-Ball:\nNope"); }
        if (pick === 2) { views.main.set("text", "8-Ball:\nAsk Pirmor"); }
        if (pick === 3) { views.main.set("text", "8-Ball:\nDefinitely"); }
        if (pick === 4) { views.main.set("text", "8-Ball:\nMaybe later"); }
        if (pick === 5) { views.main.set("text", "8-Ball:\nBlue hood says yes"); }
    }
    if (index === 3) { views.main.set("text", "^   ^\n  _\nHi Ethan!"); }
    notify.success();
    gui.viewDispatcher.switchTo(views.main);
    return [gui, views];
}, gui, views);
gui.viewDispatcher.switchTo(views.main);
eventLoop.run();
