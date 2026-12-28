// HTMLdeki elemanları seçme
const form = document.getElementById("form");
const girdi = document.getElementById("girdi");
const liste = document.getElementById("liste");

// Kayıtlı görevleri alma
let gorevler = JSON.parse(localStorage.getItem("gorevler")) || [];

// Görevleri tarayıcıya kaydetmee
function kaydet() {
  localStorage.setItem("gorevler", JSON.stringify(gorevler));
}

// Görevleri ekrana yazdırma kado
function listele() {
  liste.innerHTML = "";

  gorevler.forEach(function (gorev, sira) {
    // Liste satırı
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center gap-2";

    // Tamamlandı kutusu
    const kutu = document.createElement("input");
    kutu.type = "checkbox";
    kutu.className = "form-check-input mt-0";
    kutu.checked = gorev.tamam;
    kutu.onchange = function () {
      gorev.tamam = kutu.checked;
      kaydet();
      listele();
    };

    // Görev  yazısı
    const yazi = document.createElement("span");
    yazi.className = "flex-grow-1 text-break";
    yazi.textContent = gorev.metin;
    if (gorev.tamam) {
      yazi.className += " text-decoration-line-through text-muted";
    }

    // Silme butonu ekleme
    const sil = document.createElement("button");
    sil.className = "btn btn-sm btn-danger";
    sil.textContent = "Sil";
    sil.onclick = function () {
      gorevler.splice(sira, 1);
      kaydet();
      listele();
    };

    li.append(kutu, yazi, sil);
    liste.appendChild(li);
  });
}

// Form gönderilince yeni görev ekleme
form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engellemek ıcın

  const metin = girdi.value.trim();
  if (metin === "") return; // boş görev eklenmesinı engelleme

  gorevler.push({ metin: metin, tamam: false });
  kaydet();
  listele();
  girdi.value = "";
});

// Sayfa açılınca gorevlerı gösterme
listele();
