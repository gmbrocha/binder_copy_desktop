import XCTest

final class NativeSmoke: XCTestCase {
  func testNativeSurround() throws {
    continueAfterFailure = false
    let app = XCUIApplication(bundleIdentifier: "com.clearpathsystems.bindercopy")
    app.launch()
    XCTAssertTrue(app.buttons["New"].waitForExistence(timeout: 90), app.debugDescription)
    app.buttons["New"].click()
    let entry = app.buttons["Card art surround"]
    XCTAssertTrue(entry.waitForExistence(timeout: 20), app.debugDescription)
    XCTAssertFalse(app.buttons["A card’s colors"].exists)
    entry.click()
    let card = app.buttons["Fixture 1, Demo set"]
    XCTAssertTrue(card.waitForExistence(timeout: 20), app.debugDescription)
    // Bypass XCTest's failing auto-scroll for the already visible modal card.
    XCTAssertTrue(app.windows.firstMatch.frame.intersects(card.frame), app.debugDescription)
    print("Surround card frame: \(card.frame)")
    card.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).click()
    XCTAssertTrue(app.buttons["Generate surround"].waitForExistence(timeout: 15), app.debugDescription)
    XCTAssertFalse(app.buttons["Keep this page"].exists)
    let canGenerate = expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: app.buttons["Generate surround"])
    wait(for: [canGenerate], timeout: 15)
    app.buttons["Generate surround"].click()
    capture("Surround after explicit generation", in: app)
    app.buttons["Close"].click()
    entry.click()
    XCTAssertTrue(card.waitForExistence(timeout: 15))
    card.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).click()
    let keep = app.buttons["Keep this page"]
    XCTAssertTrue(keep.waitForExistence(timeout: 60), app.debugDescription)
    let ready = expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: keep)
    wait(for: [ready], timeout: 30)
    capture("Surround proposal", in: app)
    keep.click()
    XCTAssertTrue(app.buttons["Generation source options"].waitForExistence(timeout: 20), app.debugDescription)
    XCTAssertFalse(app.staticTexts["Background unavailable"].exists)
    capture("Surround kept", in: app)
    XCTAssertTrue(app.buttons["View surround"].waitForExistence(timeout: 10), app.debugDescription)
    app.buttons["View surround"].click()
    XCTAssertTrue(app.buttons["Keep this page"].waitForExistence(timeout: 30), app.debugDescription)
    XCTAssertTrue(app.buttons["Print saved surround"].waitForExistence(timeout: 15))
    app.buttons["Print saved surround"].click()
    capture("Letter print preview with blank center", in: app)
    XCTAssertTrue(app.buttons["Export Letter PDF"].waitForExistence(timeout: 15))
    app.buttons["Export Letter PDF"].click()
    let savePanel = app.windows["save-panel"]
    XCTAssertTrue(savePanel.buttons["CancelButton"].waitForExistence(timeout: 20), app.debugDescription)
    capture("Native PDF save dialog", in: app)
    savePanel.buttons["CancelButton"].click()
    waitUntilGone(savePanel, in: app)
    let exportReady = expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: app.buttons["Export Letter PDF"])
    wait(for: [exportReady], timeout: 10)
    app.buttons["Export Letter PDF"].click()
    XCTAssertTrue(savePanel.waitForExistence(timeout: 20))
    app.typeKey("g", modifierFlags: [.command, .shift])
    app.typeText("/tmp")
    app.typeKey(.return, modifierFlags: [])
    savePanel.buttons["Save"].click()
    waitUntilGone(savePanel, in: app)
    let saved = expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: app.buttons["Export Letter PDF"])
    wait(for: [saved], timeout: 10)
    let pdf = try Data(contentsOf: URL(fileURLWithPath: "/tmp/BinderCopy-surround-cut-lines.pdf"))
    XCTAssertTrue(pdf.starts(with: Data("%PDF-".utf8)))
    capture("Native PDF saved", in: app)
    app.buttons["Close"].click()
  }
  override func tearDown() {
    let screen = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
    screen.name = "Final native screen"
    screen.lifetime = .keepAlways
    add(screen)
    super.tearDown()
  }

  private func waitUntilGone(_ element: XCUIElement, in app: XCUIApplication) {
    let gone = expectation(for: NSPredicate(format: "exists == false"), evaluatedWith: element)
    wait(for: [gone], timeout: 15)
    XCTAssertFalse(element.exists, app.debugDescription)
  }

  private func capture(_ title: String, in app: XCUIApplication) {
    let shot = XCTAttachment(screenshot: app.screenshot())
    shot.name = title
    shot.lifetime = .keepAlways
    add(shot)
  }

  private func tab(_ name: String, in app: XCUIApplication) -> XCUIElement {
    // React Native macOS exposes role=tab as an AX Other, not an NSButton.
    app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", name)).firstMatch
  }

  func testNativeOverlayContrast() throws {
    continueAfterFailure = false
    let app = XCUIApplication(bundleIdentifier: "com.clearpathsystems.bindercopy")
    app.launch()
    XCTAssertTrue(app.buttons["New"].waitForExistence(timeout: 90), app.debugDescription)
    tab("Library", in: app).click()
    XCTAssertTrue(app.buttons["Open Contrast test"].waitForExistence(timeout: 20), app.debugDescription)
    app.buttons["Open Contrast test"].click()
    XCTAssertTrue(app.descendants(matching: .any)["page-title-cream"].waitForExistence(timeout: 30), app.debugDescription)
    XCTAssertTrue(app.descendants(matching: .any)["page-logo-dark"].exists, app.debugDescription)
    XCTAssertFalse(app.staticTexts["Background unavailable"].exists, app.debugDescription)
    capture("Generated background independent overlay contrast", in: app)
    app.buttons["New"].click()
  }

  func testNativeWorkspace() throws {
    continueAfterFailure = false
    let app = XCUIApplication(bundleIdentifier: "com.clearpathsystems.bindercopy")
    app.launch()
    XCTAssertTrue(app.buttons["New"].waitForExistence(timeout: 90), app.debugDescription)
    app.buttons["New"].click()
    let builder = app.buttons["A favorite card"]
    XCTAssertTrue(builder.waitForExistence(timeout: 90), app.debugDescription)
    XCTAssertTrue(tab("Build a page", in: app).exists, "Builder heading must be exposed to accessibility")
    let initial = XCTAttachment(screenshot: app.screenshot())
    initial.name = "Native desktop builder"
    initial.lifetime = .keepAlways
    add(initial)
    app.buttons["Page name"].click()
    let name = app.textFields["Page name"]
    XCTAssertTrue(name.waitForExistence(timeout: 10), app.debugDescription)
    capture("Compact page name", in: app)
    name.click()
    name.typeKey("a", modifierFlags: .command)
    name.typeText("Desktop test")
    app.buttons["Save page"].click()
    waitUntilGone(name, in: app)
    tab("Cards", in: app).click()
    XCTAssertTrue(app.buttons["Fixture 1, Demo set"].waitForExistence(timeout: 30), app.debugDescription)
    app.buttons["Fixture 1, Demo set"].click()
    XCTAssertTrue(app.buttons["Add to collection"].waitForExistence(timeout: 10), app.debugDescription)
    capture("Card details", in: app)
    app.buttons["Done"].click()
    waitUntilGone(app.buttons["Add to collection"], in: app)
    app.buttons["Filters (0)"].click()
    XCTAssertTrue(app.buttons["Reset"].waitForExistence(timeout: 10), app.debugDescription)
    capture("Card filters", in: app)
    app.buttons["Done"].click()
    waitUntilGone(app.buttons["Reset"], in: app)
    tab("Library", in: app).click()
    XCTAssertTrue(app.buttons["Open Desktop test"].waitForExistence(timeout: 15), app.debugDescription)
    let library = XCTAttachment(screenshot: app.screenshot())
    library.name = "Native desktop Library"
    library.lifetime = .keepAlways
    add(library)
    XCTAssertFalse(app.buttons["Dismiss error"].exists, "Native persistence must not report a secure-storage or save error: \(app.debugDescription)")
    app.buttons["Open Desktop test"].click()
    XCTAssertTrue(builder.waitForExistence(timeout: 15), app.debugDescription)
    app.buttons["Page name"].click()
    XCTAssertTrue(app.textFields["Page name"].waitForExistence(timeout: 10), app.debugDescription)
    XCTAssertEqual(app.textFields["Page name"].value as? String, "Desktop test")
    app.buttons["Cancel"].click()
    waitUntilGone(name, in: app)
    XCTAssertFalse(app.buttons["Dismiss error"].exists, app.debugDescription)
    app.terminate()
    app.launch()
    XCTAssertTrue(builder.waitForExistence(timeout: 30), app.debugDescription)
    tab("Library", in: app).click()
    XCTAssertTrue(app.buttons["Open Desktop test"].waitForExistence(timeout: 15), app.debugDescription)
    app.buttons["Open Desktop test"].click()
    XCTAssertTrue(builder.waitForExistence(timeout: 15), app.debugDescription)
    app.buttons["Page name"].click()
    XCTAssertTrue(app.textFields["Page name"].waitForExistence(timeout: 10), app.debugDescription)
    XCTAssertEqual(app.textFields["Page name"].value as? String, "Desktop test")
    app.buttons["Cancel"].click()
    waitUntilGone(name, in: app)
    XCTAssertFalse(app.buttons["Dismiss error"].exists, app.debugDescription)
  }

  func testNativePhotoAndPreview() throws {
    continueAfterFailure = false
    let app = XCUIApplication(bundleIdentifier: "com.clearpathsystems.bindercopy")
    app.launch()
    XCTAssertTrue(app.buttons["A favorite card"].waitForExistence(timeout: 90), app.debugDescription)
    XCTAssertTrue(app.buttons["A photo"].waitForExistence(timeout: 10))
    app.buttons["A photo"].click()
    XCTAssertTrue(app.windows["open-panel"].buttons["OKButton"].waitForExistence(timeout: 10), app.debugDescription)
    app.typeKey("g", modifierFlags: [.command, .shift])
    app.typeText("/tmp/bindercopy-native-photo.png")
    app.typeKey(.return, modifierFlags: [])
    app.windows["open-panel"].buttons["OKButton"].click()
    XCTAssertTrue(app.buttons["Keep this page"].waitForExistence(timeout: 30), app.debugDescription)
    capture("Photo proposal", in: app)
    app.buttons["Keep this page"].click()
    waitUntilGone(app.buttons["Keep this page"], in: app)
    XCTAssertTrue(app.buttons["Preview"].waitForExistence(timeout: 10))
    XCTAssertFalse(app.buttons["Export"].exists)
    capture("Kept desktop page", in: app)
    XCTAssertTrue(app.buttons["Custom color"].waitForExistence(timeout: 15), app.debugDescription)
    app.buttons["Custom color"].click()
    let hex = app.textFields["Hex color"]
    XCTAssertTrue(hex.waitForExistence(timeout: 10), app.debugDescription)
    let colorScroll = app.scrollViews.containing(.textField, identifier: "Hex color").firstMatch
    for _ in 0..<4 { if hex.isHittable { break }; colorScroll.scroll(byDeltaX: 0, deltaY: -300) }
    XCTAssertTrue(hex.isHittable, app.debugDescription)
    hex.click()
    hex.typeKey("a", modifierFlags: .command)
    hex.typeText("#D7C2F0")
    app.buttons["Apply color"].click()
    capture("Free custom background color", in: app)

    app.buttons["Preview"].click()
    XCTAssertTrue(app.buttons["To collect"].waitForExistence(timeout: 15))
    XCTAssertFalse(app.buttons["Download image"].exists)
    app.buttons["To collect"].click()
    XCTAssertFalse(app.buttons["Export CSV"].exists)
    capture("In-app preview and missing list", in: app)
  }
}
