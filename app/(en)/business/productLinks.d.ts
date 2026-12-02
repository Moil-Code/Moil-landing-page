export declare const PRODUCT_ANCHORS: {
	crm: string;
	money: string;
	businessPlan: string;
	moil360: string;
};

export type ToolId = 'crm' | 'money' | 'businessPlan' | 'moil360';

export declare const TOOL_PAGES: Array<{
	id: ToolId;
	en: string;
	es: string;
	label: { en: string; es: string };
	blurb: { en: string; es: string };
}>;

export declare const PRODUCT_LINKS: Array<{
	id: string;
	label: string;
	href: string;
}>;

export declare function productHref(id: string): string;

export declare function toolHref(id: string, lang?: 'en' | 'es'): string;
