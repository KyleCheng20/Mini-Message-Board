import { Router } from "express";

const indexRouter = Router();

const messages = [
  {
    text: "Hi there! I'm not sure how this works. Am I doing this correctly?",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
  {
    text: "The NBA now is just chucking up three pointers. The mid range is now a lost art.",
    user: "realPnR",
    added: new Date()
  }
];

indexRouter.get("/", (req, res) => {
    res.render("index", { messages: messages });
});

indexRouter.get("/new", (req, res) => {
    res.render("form");
});

indexRouter.get("/user/:username", (req, res) => {
    const username = req.params.username;

    const userMessages = messages.filter(message => {
        return message.user === username;
    });

    res.render("user", { userMessages: userMessages, username: username });
});

indexRouter.post("/new", (req, res) => {
    const newMessage = {
        text: req.body.messageText,
        user: req.body.username,
        added: new Date()
    }

    messages.push(newMessage);

    res.redirect("/");
});

export default indexRouter;