let musicPage = document.getElementById("music"),
  musicCategoryElements = {}, musicSubcategoryElements = {}

let videoID = 0
for (let i of Object.keys(musicData)) {
  musicData[i].videoID = videoID
  // if (musicData[i].video) {
  //   let videoWrapper = document.createElement("div")
  //   videoWrapper.classList.add("plyr__video-embed")
  //   videoWrapper.classList.add("video-inner-wrapper")
  //   videoWrapper.id = `video-${musicData[i].videoID}`
  //   videoWrapper.innerHTML = musicData[i].video
  //   id("video-storage").append(videoWrapper)
  // }

  videoID++
}



for (let i of musicCategories) {
  let details = document.createElement("details")

  let summary = document.createElement("summary")
  summary.innerHTML = `
    <h2>${i.name.replace("/", "<b>/</b>")}</h2>
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path></svg>
  `
  details.append(summary)

  let content = document.createElement("ul")
  content.classList.add("details-content")
  details.append(content)

  id("music-content").append(details)

  musicSubcategories.push({
    name: "",
    id: i.id + "-subcat",
    parent: i.id
  })

  for (let j of musicSubcategories) {
    if (j.parent != i.id) continue
    let wrapper = document.createElement("li")
    let ul = document.createElement("ul")
    ul.classList.add("sub-category")
    let title = document.createElement("h3")
    title.innerText = j.name
    if (j.name) ul.append(title)
    else ul.style.marginLeft = "-10px"
    musicSubcategoryElements[j.id] = ul
    wrapper.append(ul)
    content.append(wrapper)
  }

  musicCategoryElements[i.id] = content
}

function sortListAlphabetically(list, elem = "li") {
  let items = Array.from(list.querySelectorAll(elem))
  items.sort((a, b) =>
    a.textContent.trim().localeCompare(b.textContent.trim(), undefined, {
      sensitivity: "base"
    })
  )
  let fragment = document.createDocumentFragment()

  for (let i = 0; i < items.length; i++) {
    fragment.append(items[i])
  }
  list.append(fragment)
}

function formatTime(time) {
  let timeString = time.toString()
  if (timeString.includes(".5")) {
    return `${timeString.split(".5")[0]}′30″,`
  }
  return `${time}′,`
}

for (let [k, i] of Object.entries(musicData)) {
  let piece = document.createElement("li")

  let title = document.createElement("div")
  title.dataset.id = k
  let titleLink = document.createElement("a")
  titleLink.href = "/piece/" + (i.id || i.title.toLowerCase().replaceAll(" ", "-"))
  titleLink.innerHTML = `${i.title}`
  title.append(titleLink)

  if (i.arrangement) {
    let arrangement = document.createElement("span")
    arrangement.innerText = "Arrangement"
    arrangement.classList.add("arrangement-label")
    title.prepend(arrangement)
  }

  let titleInfo = document.createElement("div")
  titleInfo.innerHTML = `
    <span>${i.composer ? " by " + i.composer : ""}</span>
    <span class="instr">
       ${i.instr == "Lead Sheet" ? "" : "for "}
      ${i.instr.replace("divisi", "<i>(divisi)</i>")}<span class="comma">,</span>
    </span>
    <span class="time">${i.time ? formatTime(i.time) : ""}</span>
    <span class="year"> ${i.year}</span>
  `
  title.append(titleInfo)

  titleLink.onclick = e => {
    e.preventDefault()
    parent.pushState(titleLink.href)
    moveToTab("music")
  }

  piece.append(title)

  if (i.subcat) {
    musicSubcategoryElements[i.subcat].append(piece)
  } else {
    musicSubcategoryElements[i.cat + "-subcat"].append(piece)
  }
}

for (let i of document.querySelectorAll(".sub-category")) {
  sortListAlphabetically(i)
}

for (let i of document.querySelectorAll(".details-content a")) {
  let clone = i.parentElement.cloneNode(true)
  clone.classList.add("search-content-item")
  id("search-content").append(clone)
}

sortListAlphabetically(id("search-content"), ".search-content-item")

for (let i of document.querySelectorAll("#search-content a")) {
  i.onclick = e => {
    e.preventDefault()
    parent.pushState(i.href)
    moveToTab("music")
  }
}

let updateOtherInputs = true
document.querySelector("#no-filter-option input").onclick = (e = true) => {
  if (updateOtherInputs) {
    for (let i of document.querySelectorAll("#filters input")) {
      i.checked = false
      i.parentElement.parentElement.style.setProperty("--top", "-40px")
      
      document.querySelector(`#inverted-filters .filter-group[data-name=${i.name}]`).style.clipPath = "inset(-40px 0 100% 0 round calc(var(--br) - 2px))"
    }
  }
  updateOtherInputs = true
}

function getFilterValues() {
  let values = null
  for (let i of document.querySelectorAll(".filter-group:not(#inverted-filters .filter-group)")) {
    for (let j of i.querySelectorAll("input")) {
      if (j.checked && j.parentElement != id("no-filter-option")) {
        if (!values) values = []
        values.push(j.value)
      }
    }
  }

  return values
}

function search() {
  document.querySelector("#no-filter-option input").checked = false
  document.querySelector("#inverted-filters .filter-group[data-name='no-filter-option']").style.clipPath = "inset(-40px 0 100% 0 round calc(var(--br) - 2px))"
  id("no-filter-option").parentElement.style.setProperty("--top", "-40px")
  // if (!id("search-music").value.trim()) {
  //   id("music").classList.remove("search")
  //   id("search-content").style.display = "none"
  //   id("music-content").style.display = ""
  //   // document.querySelector("#no-filter-option input").checked = true
  //   // updateOtherInputs = false
  //   // document.querySelector("#no-filter-option input").click()
  //   return
  // }

  if (!getFilterValues() && !id("search-music").value.trim()) {
    document.querySelector("#no-filter-option input").click()
    id("music").classList.remove("search")
    id("search-content").style.display = "none"
    id("music-content").style.display = ""
  } else if (id("search-music").value.trim() || getFilterValues()) {
    id("music").classList.add("search")
    id("search-content").style.display = "flex"
    id("music-content").style.display = "none"

    for (let i of document.querySelectorAll("#search-content > div > a")) {
      i.parentElement.style.display = ""
      if (!i.innerText.toLowerCase().includes(id("search-music").value.toLowerCase())) {
        i.parentElement.style.display = "none"
      }

      if (getFilterValues()) {
        for (let filter of getFilterValues()) {
          let data = musicData[i.parentElement.dataset.id][filter.split(":")[0]]
          if (filter.split(":")[0] == "tags" && data) {
            // console.log(data.includes("satb"), !data.includes(filter.split(":")[1]))
            if (!data.includes(filter.split(":")[1])) i.parentElement.style.display = "none"
          } else {
            if (data != filter.split(":")[1]) {
              i.parentElement.style.display = "none"
            }
          }
        }
      }
    }
  }

  // id("music-content").style.display = "none"
  // id("search-content").style.display = "flex"

  // let index = 0
  // for (let i of document.querySelectorAll("#search-content a")) {
  //   i.parentElement.parentElement.style.display = "none"
  //   i.parentElement.parentElement.parentElement.parentElement.classList.add("hidden")
  //   i.closest(".details-content").classList.add("hidden")
  // }

  // let numResults = 0
  // for (let i of document.querySelectorAll("#search-content a")) {
  //   let value = 0
  //   if (i.innerText.toLowerCase().includes(id("search-music").value.toLowerCase()) || !id("search-music").value.trim()) {
  //     value++
  //   }
  //   if (i.parentElement.querySelector("div") && i.parentElement.querySelector("div").lastChild.innerText.trim() == id("filters").value || !id("filters").value) {
  //     value++
  //   }

  //   if (value == 2) {
  //     i.parentElement.parentElement.style.display = ""
  //     i.parentElement.parentElement.style.setProperty("--delay", index)
  //     index++
  //     i.parentElement.parentElement.parentElement.parentElement.classList.remove("hidden")
  //     i.closest(".details-content").classList.remove("hidden")
  //     numResults++
  //   }
  // }

  // id("search-num").innerHTML = `${numResults} r<span>esult${numResults == 1 ? "" : "s"}</span>`
}

id("search-music").oninput = () => {
  search()
}

id("music").onscroll = () => {
  let musicControlsPos = id("music-controls").getBoundingClientRect()
  id("music").classList.remove("bordered")
  for (let i of document.querySelectorAll("details")) {
    let pos = i.getBoundingClientRect()
    i.getElementsByTagName("summary")[0].classList.remove("bordered-details")
    if (pos.top <= musicControlsPos.bottom && pos.bottom > musicControlsPos.bottom) {
      id("music").classList.add("bordered")
      i.getElementsByTagName("summary")[0].classList.add("bordered-details")
      let left = 0, right = 0
      let top = pos.top - musicControlsPos.bottom
      let br = parseInt(document.documentElement.style.getPropertyValue("--br").replace("px", "")) || 5
      let bottom = (musicControlsPos.bottom + br + 1) - pos.bottom

      let clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round var(--br))`
      id("music").style.setProperty("--clip-path", clipPath)
      break
    }
  }
}

id("filters-button").onclick = () => {
  let height = 0
  for (let i of id("filters").children) {
    if (id("inverted-filters") == i) continue
    height += i.getBoundingClientRect().height
  }
  id("filters").style.height = height + 1 + "px"
  id("filters").classList.toggle("closed")
  id("filters-button").classList.toggle("closed")

  if (!document.querySelector("#filters :checked")) {
    document.querySelector("#no-filter-option input").checked = true
    document.querySelector("#no-filter-option input").click()
  }
}

document.addEventListener("click", e => {
  if (e.target != id("filters-button") && !id("filters-button").contains(e.target) && e.target != id("filter") && !id("filters").contains(e.target)) {
    id("filters").classList.add("closed")
    id("filters-button").classList.add("closed")
  }
})

for (let i of document.querySelectorAll(".filter-group")) {
  for (let j of i.querySelectorAll("input")) {
    j.oninput = () => {
      search()
      let jRect = j.getBoundingClientRect(), iRect = i.getBoundingClientRect()
      i.style.setProperty("--top", (jRect.top - iRect.top) + "px")
      
      document.querySelector(`#inverted-filters .filter-group[data-name=${j.name}]`).style.clipPath = `
        inset(
          ${jRect.top - iRect.top}px
          2px
          calc(100% - ${(jRect.top - iRect.top + 38)}px)
          2px
          round calc(var(--br) - 2px)
        )
      `
    }
  }
}

let inverted = document.createElement("div")
inverted.id = "inverted-filters"
inverted.innerHTML = id("filters").innerHTML
id("filters").append(inverted)

for (let i of document.querySelectorAll("#inverted-filters input")) {
  i.parentElement.parentElement.dataset.name = i.name
  i.remove()
}

for (let i of document.querySelectorAll("#inverted-filters [id]")) {
  i.id = ""
}
