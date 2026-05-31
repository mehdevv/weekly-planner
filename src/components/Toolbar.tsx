type ToolbarProps = {
  saved: boolean
  exporting: boolean
  onDownload: () => void
}

export function Toolbar({ saved, exporting, onDownload }: ToolbarProps) {
  return (
    <div className="toolbar">
      <button
        type="button"
        className="toolbar__button"
        onClick={onDownload}
        disabled={exporting}
      >
        {exporting ? 'Generating…' : 'Download PDF'}
      </button>
      <span className="toolbar__status" aria-live="polite">
        {saved ? 'Saved locally' : 'Saving…'}
      </span>
    </div>
  )
}
