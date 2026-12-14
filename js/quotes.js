/*
 * Quote bank for the home page. One is shown per visit, chosen at random,
 * never the same one twice in a row. Add entries as { text, author };
 * leave author out if unknown. Write plain quotes: the page adds the quotation marks.
 */

window.QUOTES = [
  { text: "Self-confidence is the first requisite to great undertakings.", author: "Samuel Johnson" },
  { text: "I attribute my success to this\u2014I never took or gave any excuse.", author: "Florence Nightingale" },
  { text: "The man that loves walking walks further than the man that loves the destination.", author: "Sal Di Stefano" },
  { text: "History repeats itself because no one was listening the first time." },
  { text: "You may delay, but time will not.", author: "Benjamin Franklin" },
  { text: "Words may show a man\u2019s wit, but actions his meaning.", author: "Benjamin Franklin" },
  { text: "You can never plan the future by the past.", author: "Edmund Burke" },
  { text: "The man who exalts himself will be humbled by the world, but the man who knows that he can improve will earn the sky." },
  { text: "Your body can stand almost anything. It\u2019s your mind that you have to convince.", author: "Mike Mentzer" },
  { text: "Addiction is proof that you are capable of intense devotion. You just serve a false god." },
  { text: "Never argue with stupid people. They will drag you down to their level and then beat you with experience.", author: "Mark Twain" },
  { text: "The fundamental cause of the trouble is that in the modern world the stupid are cocksure while the intelligent are full of doubt.", author: "Bertrand Russell" },
  { text: "You don\u2019t have to keep making comebacks if you stop letting yourself slip." },
  { text: "Strategy will compensate the talent. The talent will never compensate the strategy.", author: "Marco Pierre White" },
];

(function () {
  var text = document.getElementById("quote-text");
  var author = document.getElementById("quote-author");
  var bank = window.QUOTES;
  if (!text || !author || !bank.length) return;

  var last = -1;
  try { last = Number(localStorage.getItem("lastQuote")); } catch (e) {}

  var i = Math.floor(Math.random() * bank.length);
  if (bank.length > 1 && i === last) i = (i + 1) % bank.length;

  text.textContent = "“" + bank[i].text + "”";
  author.textContent = bank[i].author || "";
  author.parentNode.hidden = !bank[i].author;
  try { localStorage.setItem("lastQuote", String(i)); } catch (e) {}
})();
