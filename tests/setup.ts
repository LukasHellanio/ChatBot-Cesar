import '@testing-library/jest-dom'
import { afterEach } from 'vitest'
import { installFakeWebSocket, resetFakeWebSocket } from './utils/fakeWebSocket'

installFakeWebSocket()

if (!HTMLElement.prototype.scrollTo) {
  HTMLElement.prototype.scrollTo = () => undefined
}

afterEach(() => {
  resetFakeWebSocket()
})
