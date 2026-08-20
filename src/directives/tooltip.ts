export function tooltip(el: HTMLElement, {value}: {value: string}) {
    el.style.position = 'relative'
    const tooltip = document.createElement('span')
    tooltip.innerText = value
    tooltip.style.position = 'absolute'
    tooltip.style.background = "black"
    tooltip.style.padding = '5px'
    tooltip.style.top = '-10px'
    tooltip.style.color = 'white'
    tooltip.style.zIndex = '1000'
    tooltip.style.display = 'none'
    el.append(tooltip)
    el.addEventListener('mouseover', () => {
        tooltip.style.display = 'inline'
    })
    el.addEventListener('mouseleave', () => {
        tooltip.style.display = 'none'
    })
}
