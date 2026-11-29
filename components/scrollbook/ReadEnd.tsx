/* An invisible line at the end of the story's text: where the reading-progress line under the top bar (ReadProgress)
   reaches full. Reading is counted when the story is opened (MarkRead), not here. */
export default function ReadEnd() {
  return <div className="sb-read-end" style={{ height: 1 }} aria-hidden />;
}
