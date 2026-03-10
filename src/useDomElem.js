export default function useDomElem({ classname }) {
  const [targetElem] = document.getElementsByClassName(classname);
  return targetElem;
}
