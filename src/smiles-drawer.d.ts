declare module 'smiles-drawer' {
  export interface DrawerOptions {
    width?: number
    height?: number
    [key: string]: unknown
  }

  export class SvgDrawer {
    constructor(options?: DrawerOptions)
    draw(
      tree: unknown,
      target: SVGElement | string,
      theme?: 'light' | 'dark',
      infoOnly?: boolean,
    ): void
  }

  export class Drawer {
    constructor(options?: DrawerOptions)
    draw(
      tree: unknown,
      target: HTMLCanvasElement | string,
      theme?: 'light' | 'dark',
      infoOnly?: boolean,
    ): void
  }

  export function parse(
    smiles: string,
    successCallback: (tree: unknown) => void,
    errorCallback?: (err: unknown) => void,
  ): void

  const SmilesDrawer: {
    SvgDrawer: typeof SvgDrawer
    Drawer: typeof Drawer
    parse: typeof parse
  }

  export default SmilesDrawer
}
