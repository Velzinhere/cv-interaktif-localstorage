function simpanData(){

  let nama = document.getElementById("nama").value;
  let tentang = document.getElementById("tentang").value;
  let skill = document.getElementById("skill").value;
  let kontak = document.getElementById("kontak").value;

  localStorage.setItem("nama", nama);
  localStorage.setItem("tentang", tentang);
  localStorage.setItem("skill", skill);
  localStorage.setItem("kontak", kontak);

  // FOTO
  let file = document.getElementById("foto").files[0];

  if(file){

    let reader = new FileReader();

    reader.onload = function(e){

      localStorage.setItem("foto", e.target.result);

      tampilData();

      alert("CV berhasil disimpan!");
    }

    reader.readAsDataURL(file);

  }else{

    tampilData();

    alert("CV berhasil disimpan!");
  }
}

function tampilData(){

  let nama = localStorage.getItem("nama");
  let tentang = localStorage.getItem("tentang");
  let skill = localStorage.getItem("skill");
  let kontak = localStorage.getItem("kontak");
  let foto = localStorage.getItem("foto");

  document.getElementById("cvNama").innerHTML =
    nama || "Moch Rivel";

  document.getElementById("outputNama").innerHTML =
    nama || "-";

  document.getElementById("outputTentang").innerHTML =
    tentang || "-";

  document.getElementById("outputSkill").innerHTML =
    skill || "-";

  document.getElementById("outputKontak").innerHTML =
    kontak || "-";

  document.getElementById("nama").value =
    nama || "";

  document.getElementById("tentang").value =
    tentang || "";

  document.getElementById("skill").value =
    skill || "";

  document.getElementById("kontak").value =
    kontak || "";

  // FOTO PROFILE
  if(foto){
    document.getElementById("profileImage").src = foto;
  }
}

window.onload = tampilData;