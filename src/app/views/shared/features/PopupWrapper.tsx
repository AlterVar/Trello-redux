import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';

const PopupWrapper = ({children}: {children: ReactNode}) => {
	const portalRoot = document.getElementById("popup-root");
	if (portalRoot) return createPortal(children, portalRoot);
}

export default PopupWrapper;