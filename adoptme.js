document
  .getElementById("adoptForm")
  .addEventListener("submit", function (event) {
    let name = document.getElementById("fullname").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let pet = document.getElementById("petcount").value;
    let accept = document.getElementById("accept").checked;

    // ตรวจชื่อ
    if (name === "") {
      alert("กรุณากรอกชื่อ-นามสกุล");
      event.preventDefault();
      return;
    }

    // ตรวจเบอร์
    if (phone === "") {
      alert("กรุณากรอกเบอร์ติดต่อ");
      event.preventDefault();
      return;
    }

    // ตรวจจำนวนสัตว์เลี้ยง
    if (pet === "" || isNaN(pet) || pet < 0 || pet > 100) {
      alert("จำนวนสัตว์เลี้ยงต้องเป็นตัวเลขระหว่าง 0 ถึง 100");
      event.preventDefault();
      return;
    }

    // ตรวจ checkbox
    if (!accept) {
      alert(
        "กรุณารับทราบว่าการส่งแบบฟอร์มนี้เป็นการแจ้งความสนใจ โดยไม่รับรองการได้รับอุปการะสุนัข",
      );
      event.preventDefault();
      return;
    }
  });
