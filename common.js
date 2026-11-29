document.querySelector(".toggle-menu-button").addEventListener("click", () => {
  document.querySelector(".header-site-menu").classList.toggle("is-show");
});

const itemList = document.querySelector(".item-list");
const galleryItems = itemList ? [...itemList.querySelectorAll("li")] : [];

if (itemList && galleryItems.length > 0) {
  const copiedItems = galleryItems.map((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    itemList.append(copy);
    return copy;
  });

  const loopWidth = copiedItems[0].offsetLeft - galleryItems[0].offsetLeft;
  const scrollAmount =
    galleryItems.length > 1
      ? galleryItems[1].offsetLeft - galleryItems[0].offsetLeft
      : 0;

  itemList.addEventListener("scroll", () => {
    if (loopWidth && itemList.scrollLeft >= loopWidth) {
      itemList.scrollLeft -= loopWidth;
    }
  });

  setInterval(() => {
    itemList.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }, 3000);
}
