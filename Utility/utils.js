
export async function acceptAlert(page) {
    page.once("dialog", async dialog => {
        await dialog.accept()
    })
}

export async function dismissAlert(page) {
    page.once("dialog", async dialog => {
        await dialog.dismiss()
    })
}
export async function enterPromptValue(page, value) {
    page.once("dialog", async dialog => {
        await dialog.accept(value)
    })
}

export function getOrgName(baseName){
    return baseName+Date.now()
}

export async function selectDropdown(page,locator,value){
    await page.locator(lacator).selectOption(value)
}

