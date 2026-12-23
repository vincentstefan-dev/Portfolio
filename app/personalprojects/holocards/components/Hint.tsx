/** Little retro window, like the easter egg on About me, that points at the numbers. */
export default function Hint() {
  return (
    <div className="xp" aria-hidden="true">
      <div className="xpbar"><span>System.exe</span><i>_</i><i>□</i><i>×</i></div>
      <div className="xpbody">&gt; click here<br />&gt; on any number</div>
    </div>
  );
}
