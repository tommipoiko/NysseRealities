import {
  waitForEvenAppBridge,
  TextContainerProperty,
  TextContainerUpgrade,
  CreateStartUpPageContainer,
  OsEventTypeList,
} from '@evenrealities/even_hub_sdk'

const bridge = await waitForEvenAppBridge()

const mainText = new TextContainerProperty({
  xPosition: 0,
  yPosition: 0,
  width: 576,
  height: 288,
  borderWidth: 0,
  borderColor: 5,
  paddingLength: 4,
  containerID: 1,
  containerName: 'main',
  content: 'Hello from G2!\n\nTap to count: 0\nDouble-tap to exit',
  isEventCapture: 1,
})

const result = await bridge.createStartUpPageContainer(
  new CreateStartUpPageContainer({
    containerTotalNum: 1,
    textObject: [mainText],
  }),
)

if (result !== 0) {
  console.error('createStartUpPageContainer failed:', result)
}

let count = 0

bridge.onEvenHubEvent((event) => {
  const textEvent = event.textEvent
  const sysEvent = event.sysEvent
  console.log("\nALALALALALALALALLALALALA SOMETHING WAS CLICKED OR SOMETHING\n\n")
  console.log(event.listEvent)
  console.log(event.textEvent)
  console.log(event.sysEvent)
  console.log(event.audioEvent)
  console.log(event.jsonData)
  if (!textEvent && !sysEvent) return

  if (sysEvent) {
    switch (sysEvent.eventType) {
      case OsEventTypeList.CLICK_EVENT:
      case undefined:
        count += 1
        bridge.textContainerUpgrade(new TextContainerUpgrade({
          containerID: 1,
          containerName: 'main',
          content: `Hello from G2!\n\nTap to count: ${count}\nDouble-tap to exit`,
        }))
        break

      case OsEventTypeList.DOUBLE_CLICK_EVENT:
        bridge.shutDownPageContainer(1) // TODO ask the user do ya wanna leave you know.
        break
    }
  }

  if (textEvent) {
    switch (textEvent.eventType) {
      case OsEventTypeList.SCROLL_TOP_EVENT:
        break

      case OsEventTypeList.SCROLL_BOTTOM_EVENT:
        break
    }
  }
})
