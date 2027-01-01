it("does not read localStorage when loading Twoslash in Node", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage")
  const get = jest.fn()
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get })
  try {
    jest.isolateModules(() => {
      require("../src/index")
    })
    expect(get).not.toHaveBeenCalled()
  } finally {
    if (original) Object.defineProperty(globalThis, "localStorage", original)
    else Reflect.deleteProperty(globalThis, "localStorage")
  }
})
