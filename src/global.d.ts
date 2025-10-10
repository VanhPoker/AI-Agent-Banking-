declare module '*.jsx' {
  import * as React from 'react'
  export default React.ComponentType<any>
}

interface Window {
  __WS_TOKEN__?: string
}
