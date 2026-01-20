function jaiHind() {
  // Purani speech band
  window.speechSynthesis.cancel();

  // New speech
  var msg = new SpeechSynthesisUtterance();
  msg.text = "Jai Hind";
  msg.lang = "hi-IN";   // Hindi
  msg.rate = 0.9;
  msg.pitch = 1;
  msg.volume = 1;

  window.speechSynthesis.speak(msg);
}
