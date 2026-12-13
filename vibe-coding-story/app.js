const steps = [
  {
    label: "말하기",
    title: "무엇을 만들고 싶은지<br>내 말로 먼저 정리한다.",
    copy: "“이 자료에서 무엇을 알아보고 싶지?” 목적, 입력 자료, 필요한 결과를 먼저 적는다.",
    note: "좋은 질문은 내가 가진 맥락에서 시작한다."
  },
  {
    label: "만들기",
    title: "작은 단위로 만들고,<br>바로 결과를 본다.",
    copy: "한 번에 다 맡기지 않고 기능과 분석을 나눠 요청한다. 코드 설명도 함께 받아 모르는 부분을 줄인다.",
    note: "작게 실행하면 틀린 곳도 빨리 찾을 수 있다."
  },
  {
    label: "확인하기",
    title: "숫자와 화면을 보고<br>내가 결론을 결정한다.",
    copy: "분석 결과를 자료와 대조하고, 웹사이트는 직접 열어 흐름을 확인한다. 해석의 한계도 함께 적는다.",
    note: "AI가 만든 결과의 책임은 결국 설명하는 사람에게 있다."
  }
];
const controls = [...document.querySelectorAll(".step-control")];
const progress = [...document.querySelectorAll(".demo-progress i")];
function showStep(index) {
  const step = steps[index];
  document.getElementById("demo-number").textContent = String(index + 1).padStart(2, "0");
  document.getElementById("demo-label").textContent = step.label;
  document.getElementById("demo-title").innerHTML = step.title;
  document.getElementById("demo-copy").textContent = step.copy;
  document.getElementById("demo-note").textContent = step.note;
  controls.forEach((control, i) => {
    const active = i === index;
    control.classList.toggle("active", active);
    control.setAttribute("aria-pressed", String(active));
  });
  progress.forEach((bar, i) => bar.classList.toggle("is-on", i === index));
}
controls.forEach((control) => control.addEventListener("click", () => showStep(Number(control.dataset.step))));
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "메뉴 열기" : "메뉴 닫기");
  nav.classList.toggle("open", !expanded);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "메뉴 열기");
  nav.classList.remove("open");
}));
