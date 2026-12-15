console.log("hello world");
//변수에 담아두기
const header = document.querySelector(".header");
const btnAll = document.querySelector(".btn-all");
const depth01List = document.querySelectorAll(".depth01");
const depth02List = document.querySelectorAll(".depth02");
console.log(depth01List);
//.btn-all을 누르면 .header에 active라는 클래스를 달면 된다.
btnAll.addEventListener("click", () => {
  //alert("이벤트를 캐취해서 경고창을 띄웁니다.");
  header.classList.toggle("active");
});
//depth01을 누르면 같은 li안에 있는 depth02를 보이게 해야 한다.
// depth01List[0].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// depth01List[1].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// depth01List[2].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// depth01List[3].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// depth01List[4].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// depth01List[5].addEventListener("click", (e) => {
//   e.preventDefault();
//   alert("이벤트를 캐취해서 경고창을 띄웁니다.");
// });
// for (let i = 0; i < 6; i++) {
//   depth01List[i].addEventListener("click", (e) => {
//     e.preventDefault();
//     alert("이벤트를 캐취해서 경고창을 띄웁니다.");
//   });
// }
depth01List.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    //alert("이벤트를 캐취해서 경고창을 띄웁니다.");
    const depth02 = item.closest("li").querySelector(".depth02");
    depth02List.forEach((item02) => {
      if (item02 !== depth02) {
        item02.classList.remove("active");
        item02.style.height = "0px";
      }
    });
    depth02.classList.toggle("active");
    if (depth02.classList.contains("active")) {
      depth02.style.height = depth02.scrollHeight + "px";
    } else {
      depth02.style.height = "0px";
    }
    //depth02.style.display = "block";
  });
});
const mediaSlider = new Swiper(".media .slider", {
  slidesPerView: "auto",
  spaceBetween: 0,
});
