/** The curve language of the site: angled sides with soft corners, in object-bounding-box units. */
export function CutDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <clipPath id="cut-a" clipPathUnits="objectBoundingBox"><path d="M.07,.07 Q.07,.02 .13,.015 C.4,-.005 .66,.01 .93,.05 Q.99,.06 .985,.12 L.93,.92 Q.925,.975 .865,.98 C.6,1.005 .34,.99 .07,.955 Q.01,.945 .012,.885 Z" /></clipPath>
        <clipPath id="cut-b" clipPathUnits="objectBoundingBox"><path d="M.02,.09 Q.02,.04 .09,.033 C.37,-.01 .63,-.01 .91,.033 Q.98,.04 .98,.09 L.98,.91 Q.98,.96 .91,.967 C.63,.935 .37,.935 .09,.967 Q.02,.96 .02,.91 Z" /></clipPath>
        <clipPath id="cut-c" clipPathUnits="objectBoundingBox"><path d="M.015,.115 Q.01,.06 .07,.05 C.34,.01 .6,-.005 .87,.015 Q.93,.02 .93,.07 L.988,.885 Q.99,.945 .93,.955 C.66,.99 .4,1.005 .135,.98 Q.075,.975 .07,.92 Z" /></clipPath>
      </defs>
    </svg>
  );
}
