const coffeeMenu = [
    {
        id: 1,
        name:"아메리카노",
        Image:"images/menu1.jpg",
        description:"원두 고유의 풍미를 느낄 수 있는 깔끔하고 담백한 커피",
        price:"4500원",
    },
        {
        id: 2,
        name:"카페 라떼",
        Image:"images/menu2.jpg",
        description:"진한 농도의 에스프레소와 부드러운 스팀 밀크가 조화롭게 어우러진 음료",
        price:"5000원",
    },
        {
        id: 3,
        name:"카푸치노",
        Image:"images/menu3.jpg",
        description:"부드러운 우유 거품이 매력적인 에스프레소 음료",
        price:"5000원",
    },
        {
        id: 4,
        name:"카페 모카",
        Image:"images/menu4.jpg",
        description:"진한 초콜릿 시럽과 에스프레소, 스팀 밀크가 어우러져 달콤하고 깊은 맛을 자랑하는 음료",
        price:"5500원",
    },
        {
        id: 5,
        name:"카라멜 마키야또",
        Image:"images/menu5.jpg",
        description:"향긋한 바닐라 향과 카라멜 소스가 어우러진 달콤한 에스프레소 음료"
        ,
        price:"5900원",
    },

    
];

const menuItems = document.querySelectorAll(".menu-item");
const popup = document.querySelector(".popup");
const popupClose = document.querySelector(".popup-close");

menuItems.forEach((item,index)=> {
 item.querySelector(".menu-button").addEventListener("click",() =>{
    const menu = coffeeMenu[index]

    popup.querySelector(".popup-title").textContent = menu.name;
    popup.querySelector(".popup-left img").src = menu.Image;
    popup.querySelector(".popup-details").textContent = menu.description;
    popup.querySelector(".popup-price").textContent = menu.price;
    popup.computedStyleMap.display = "flex";
     });
}
);

popupClose.addEventListener("click",()=>
{
    popup.computedStyleMap.display = "none";
});

const orderFrom = document.getElementById("orderFrom");

orderFrom.addEventListener("submit",(e)=>{
    e.preventDefault();
    const popupTitle = popup.querySelector(".popup-title").textContent;
    const temperature = e.target.elements["temperature"].value;
    const size = e.target.elements["size"].value;
    const takeout =e.target.elements["takeout"].checked ? "테이크 아웃":"매장 이용";

    alert(`[주문완료]\n${popupTitle}\n${temperature}, ${size},${takeout}`)
});