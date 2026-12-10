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
    res.render("index", {messages: messages});
});

export default indexRouter;