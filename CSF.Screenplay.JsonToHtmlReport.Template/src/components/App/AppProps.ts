import type { ViewMode } from '../Navigation';
import type { ScreenplayReport } from '../../ts/ReportLoader'

export type AppProps = {
    viewMode : ViewMode,
    report? : ScreenplayReport,
}