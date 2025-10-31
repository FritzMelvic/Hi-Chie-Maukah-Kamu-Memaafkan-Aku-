(() => {
  const bgEl = document.getElementById("bg");
  const pesanTA = document.getElementById("pesan");
  const actionArea = document.getElementById("actionArea");
  const typeSound = document.getElementById("typeSound");
  const bgMusic = document.getElementById("bgMusic");

  if (bgEl) bgEl.style.backgroundImage = "url('bg.webp')";


  // text array
  const paragraphs = [
    `Hey chie… I've been meaning to say this for a while now, but only now can i write this calmly. I want to say something dengan jujur yah, dan semoga kamu bisa baca ini sampai akhir. Aku sadar akhir-akhir ini aku keliatan beda, kayak tiba-tiba ngilang dan mungkin keliatan kayak gak peduli. But actually bukan itu, Chie... Absolutely not. And aku ngerti kalo kamu mungkin ngerasa overthinking, atau bahkan kecewa… Tapi aku pengen jelasin semuanya dengan tenang ke kamu, tanpa drama.`,
    `Waktu aku off pertama kali, sebenernya aku cuma pengen ngatur mood dulu, saat itu, the moments i'm with you feel like a dream dan aku gak merasa hal itu terasa nyata. Karena, hal itu terlalu indah untuk menjadi kenyataan yang membuat kepikiran terus dan sampai my mentality overhead. Lalu saat yang kedua kalinya aku ngilang satu hari penuh lebih setengah itu… Itu sebenernya aku lagi bener-bener drop, chie. Lambung aku sakit banget, rasanya kayak terbakar dan perih, mungkin karena pola makan aku yang gak beres beberapa hari terakhir. Dan pada malam itu aku niatnya mau on lagi, bales kamu, tapi pas disaat sore hari aku malah ketiduran, dan rasanya itu tuh bukan seperti tidur yang biasanya?? Literally kek pingsan, maybe? Soalnya aku bener-bener gak sadar sampai jam 10 pagi di besoknya. And i woke up feeling empty, still tired, tapi at the same time lega, karena akhirnya aku bisa napas sedikit.`,
    `Aku gak mau on waktu kondisi aku kayak gitu, aku takut soalnya nanti malah bawa vibe jelek ke kamu. Karena hal tersebut, badan dan pikiran aku jadi gak stabil, dan aku ngerasa capek banget, physically and mentally. Makanya, aku cuma pengen istirahat penuh biar bisa pulih. Jujur, aku juga sempet pengen manja, pengen diperhatiin, but I stopped myself. Karena aku inget dulu pas belum deket-deket banget, waktu aku lagi gak enak badan, aku pernah pengen hal yang sama tapi kayak belum waktunya. Itu sebabnya dari pada terjadi hal yang sama seperti sebelumnya, sekarang saat udah mulai deket, maybe?? Aku malah menghilang. And yeah, that was my mistake. Aku cuma pengen kamu tau kalau aku gak pernah bermaksud ngejauh, aku cuma lagi sibuk karena keasikan berantem sama diri sendiri dan tubuhku (Alter Ego?).`,
    `Tapi jujur, Chie… Aku bener-bener kangen. Bukan cuma karena udah jarang chat kayak dulu, tapi karena aku kangen “you”. The way you talk, the way you reply so chill but still warm, dan cara kamu yang bikin hal kecil yang random pun jadi berasa spesial dan menenangkan. and sometimes... I still remember that day; waktu kita keluar bareng. Waktu dimana kamu peluk aku di motor, aku masih inget banget rasanya… hangat, tenang, dan jujur that was the first time aku dipeluk seorang gadis, dan aku saat itu ngerasa bahwa dipeluk sama seseorang yang kita suka akan nyaman dan menenangkan banget. Tangan kamu yang lembut dan mungil banget waktu aku pegang, yang rasanya walaupun lembut dan mungil, namun anehnya, hal itu malah terasa hangat sekali sehingga aku pengen genggam terus. Tapi karena aku lagi nyetir, aku cuma bisa diem, grogi, deg-degan parah, sampe gak tau harus ngomong apa. After that, setiap aku mencium aroma parfum kamu yang masih nempel di baju aku tuh, rasa-rasanya kayak dibawa balik ke momen itu lagi. It's crazy, right?? But it's true; that scent makes me feel calm, like you're still there somehow. Mungkin buat orang lain hal itu kecil, tapi buat aku, itu berharga banget.`,
    `So yeah, maybe aku keliatan kayak sadboy belakangan ini, walaupun gak aku tunjukkan sama sekali; tapi, itu cuma karena aku bener-bener care, and maybe, because I miss us. I miss the way things used to be; like, ngobrol ringan, ketawa kecil, bahas hal random tapi somehow always feels warm. Maybe kalau aku gak ada kamu, Chie… I think my day yang kujalani gak akan pernah sama lagi. You make everything feel a bit more alive, a bit more meaningful. You're not the kind of girl who tries too hard buat kelihatan sempurna, but somehow you make everything around you better; including me.`,
    `Aku tau mungkin hubungan kita belum lama, bahkan belum sampai sebulan penuh kita kenal, tapi aku ngerasa banyak hal berubah sejak kamu muncul. You made me feel something I thought I'd lost; that calmness, that sense of being understood. And kamu ngerti aku dengan cara yang gak banyak orang bisa. Yang paling aku takutkan itu ialah, kehilangan hubungan dengan kamu dan tidak bisa kembali seperti sebelumnya lagi. Dan jujur aja, kalau aku gak bisa baikan lagi sama kamu, mungkin aku bakal lebih milih pergi jauh, mulai lagi dari nol, maybe even ke jepang atau entah ke mana-pun itu saat aku sudah lulus nanti atau saat liburan. Bukan karena aku mau kabur, tapi karena aku takut gak bisa move on dari perasaan yang cuma bisa aku rasain saat bareng kamu.`,
    `I'm not asking you to forgive me right away, Chie. I just want you to know the truth; that I never meant to disappear just to hurt you. Aku cuma pengen sembuh, tenang, dan balik lagi dengan keadaan yang lebih baik, biar bisa hadir buat kamu sepenuhnya, tanpa ngerusak suasana, tapi malah berakhir sebaliknya yahh?? oh yeah… i'm sorry. And thank you, for being there Chie; even just for a while. Dan maaf kalau aku bikin semuanya berubah, padahal yang aku mau cuma tetep deket dan baik-baik aja sama kamu. Aku juga nggak tau, apakah kamu akan memaafkan aku, dan dapat kembali seperti sebelumnya atau tidak.`,
    `But satu hal yang pasti "you're still my favorite part of the day, chie. Always have been.🤍🤍”`
  ];

  const fullText = paragraphs.join("\n\n");
  let i = 0;
  const speed = 50;
  const delayBetweenParagraphs = 1800;
  let typingRunning = false;

  window.addEventListener("load", async () => {
    const allow = localStorage.getItem("allowPlay");

    try {
      if (allow === "yes") {
        localStorage.removeItem("allowPlay");
        bgMusic.currentTime = 0;
        bgMusic.volume = 0.75;
        bgMusic.loop = true;
        bgMusic.muted = false;
        await bgMusic.play();
        console.log("🎵 Musik auto-play OK");
      } else {
        document.body.addEventListener(
          "click",
          async () => {
            bgMusic.muted = false;
            await bgMusic.play().catch(() => {});
            console.log("🎶 Musik mulai setelah klik");
          },
          { once: true }
        );
      }
    } catch (err) {
      console.warn("Autoplay gagal:", err);
    }

    if (!typingRunning) {
      typingRunning = true;
      i = 0;
      typeWriter();
    }
  });

  function playTypeSound() {
    try {
      typeSound.pause();
      typeSound.currentTime = 0;
      typeSound.volume = 0.55;
      typeSound.play();
    } catch (e) {}
  }

  function typeWriter() {
    if (i < fullText.length && typingRunning) {
      const ch = fullText.charAt(i);
      pesanTA.value += ch;
      pesanTA.scrollTop = pesanTA.scrollHeight;

      if (/[a-zA-Z0-9.,!?'"()]/.test(ch)) playTypeSound();

      if (ch === "\n" && fullText.charAt(i + 1) === "\n") {
        i++;
        setTimeout(typeWriter, delayBetweenParagraphs);
      } else {
        i++;
        setTimeout(typeWriter, speed);
      }
    } else if (i >= fullText.length) {
      typingRunning = false;
      i = fullText.length; // <--- biar gak nulis lagi
      showButton();
    }
  }

  function showButton() {
    actionArea.style.display = "block";
    actionArea.innerHTML = `
      <div class="button animate__animated animate__fadeInUp">
        <button><a href="propose.html">Sedikit Lagi Lhoo..</a></button>
      </div>`;
  }
})();