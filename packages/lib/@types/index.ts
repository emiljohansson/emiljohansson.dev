import type { FunctionComponent as FC, ReactNode } from 'react'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export type FunctionComponent<P = {}> = FC<
	P & {
		children?: ReactNode | ReactNode[]
	}
>
