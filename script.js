document.getElementById("yil").addEventListener("input", function () {
  const yil = this.value;
  const simdikiYil = new Date().getFullYear();

  document.getElementById("hata").innerText =
    (yil < 1950 || yil > simdikiYil)
    ? "Geçerli bir yıl girin"
    : "";
});


// Kullanıcı Adı Kontrolü
const userInput = document.getElementById('new_username');
const userHata = document.getElementById('user-hata');

userInput.addEventListener('input', () => {
    // Regex: Boşluk yok, en az 1 büyük, 1 küçük harf, 5-15 karakter, sadece _ ve .
    const userRegex = /^(?=\S+$)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9_.]{5,15}$/;
    
    if (!userRegex.test(userInput.value)) {
        userHata.innerText = "Geçersiz kullanıcı adı! (Boşluksuz, 5-15 krk, 1 büyük-küçük harf zorunlu)";
        userHata.style.display = "block";
        userInput.classList.add("input-hata");
    } else {
        userHata.style.display = "none";
        userInput.classList.remove("input-hata");
    }
});

// Parola Kontrolü
const passInput = document.getElementById('new_password');
const passHata = document.getElementById('pass-hata');

passInput.addEventListener('input', () => {
    
    const passRegex = /^(?=\S+$)(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9]{6,15}$/;

    if (!passRegex.test(passInput.value)) {
        passHata.innerText = "Geçersiz parola! (Sembol yasak, 6-15 krk, 1 büyük-küçük harf zorunlu)";
        passHata.style.display = "block";
        passInput.classList.add("input-hata");
    } else {
        passHata.style.display = "none";
        passInput.classList.remove("input-hata");
    }
});