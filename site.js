(function () {
  var dlg = document.getElementById('lb');
  var img = document.getElementById('lbimg');
  var cap = document.getElementById('lbcap');

  document.querySelectorAll('.shot-btn, .gshot, .wstep-shot').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.querySelector('img');
      img.src = b.dataset.full;
      img.alt = t ? t.alt : '';
      cap.textContent = t ? t.alt : '';
      if (typeof dlg.showModal === 'function') { dlg.showModal(); }
    });
  });

  document.getElementById('lbx').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) {
    var r = img.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      dlg.close();
    }
  });
})();
