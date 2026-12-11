import { describe, test, expect } from 'vitest';
import {render, screen} from '@testing-library/preact';
import '@testing-library/jest-dom/vitest';
import { App } from './App';
import { h } from 'preact';
import { getReportLoader } from '../../ts/ReportLoader';
import { AppProps } from './AppProps';

const sampleReportJson = `{"Metadata":{"Timestamp":"2026-11-14T12:26:24.2729551+00:00","ReportVersion":"2.0.0"},"Performances":[{"NamingHierarchy":[{"Id":"CSF.Screenplay.Selenium.TestWebappSetupAndTeardown","Name":"CSF.Screenplay.Selenium.TestWebappSetupAndTeardown","IsGeneratedId":false},{"Id":"CSF.Screenplay.Selenium.Actions.DeselectByValueTests","Name":"CSF.Screenplay.Selenium.Actions.DeselectByValueTests","IsGeneratedId":false},{"Id":"CSF.Screenplay.Selenium.Actions.DeselectByValueTests.DeselectTheOptionWithValueFromShouldLeaveOneSelectedItem","Name":"CSF.Screenplay.Selenium.Actions.DeselectByValueTests.DeselectTheOptionWithValueFromShouldLeaveOneSelectedItem","IsGeneratedId":false}],"Outcome":"Success","Reportables":[{"Kind":"ActorCreatedReport","Report":"Webster joined the performance","Actor":"Webster","Started":"00:00:02.3899213"},{"Kind":"ActorGainedAbilityReport","Report":"Webster is able to browse the web using chrome (windows): 157.0.8103.51, and do their best to collect console logs","Actor":"Webster","Started":"00:00:07.4864053"},{"Kind":"ActorGainedAbilityReport","Report":"Webster is able to use the base URI http://localhost:5102/","Actor":"Webster","Started":"00:00:07.4865967"},{"Kind":"ActorGainedAbilityReport","Report":"Webster is able to get file system paths for assets","Actor":"Webster","Started":"00:00:07.4867765"},{"Kind":"ActorSpotlitReport","Report":"Webster was put into the spotlight","Actor":"Webster","Started":"00:00:07.4880668"},{"Kind":"PerformableReport","Type":"CSF.Screenplay.Selenium.Tasks.NavigateToUrl","Phase":"Given","Ended":"00:00:08.5946059","Result":null,"HasResult":false,"Exception":null,"ExceptionIsBubbling":false,"Assets":null,"Reportables":[{"Kind":"PerformableReport","Type":"CSF.Screenplay.Selenium.Actions.OpenUrl","Phase":null,"Ended":"00:00:08.5945455","Result":null,"HasResult":false,"Exception":null,"ExceptionIsBubbling":false,"Assets":null,"Reportables":null,"Report":"Webster opens their browser at the test page: http://localhost:5102/DeselectionTests.html","Actor":"Webster","Started":"00:00:07.4896803"},{"Kind":"PerformableReport","Type":"CSF.Screenplay.Selenium.Tasks.BeginCollectingLogsWithJavaScriptIfApplicable","Phase":null,"Ended":"00:00:08.5945975","Result":null,"HasResult":false,"Exception":null,"ExceptionIsBubbling":false,"Assets":null,"Reportables":null,"Report":"Webster chooses whether they should collect web browser console logs using JavaScript; they should not","Actor":"Webster","Started":"00:00:08.5945540"}],"Report":"Webster opens their browser at the test page, respecting a base URL if applicable","Actor":"Webster","Started":"00:00:07.4890157"},{"Kind":"PerformableReport","Type":"CSF.Screenplay.Selenium.Actions.DeselectByValue, via SingleElementPerformableAdapter","Phase":"When","Ended":"00:00:08.9844637","Result":null,"HasResult":false,"Exception":null,"ExceptionIsBubbling":false,"Assets":null,"Reportables":null,"Report":"Webster deselects the option with value Three from the select element","Actor":"Webster","Started":"00:00:08.5948915"},{"Kind":"PerformableReport","Type":"CSF.Screenplay.Selenium.Queries.TextQuery, via SingleElementQuery, via SingleElementPerformableWithResultAdapter","Phase":"Then","Ended":"00:00:09.1021805","Result":"First","HasResult":true,"Exception":null,"ExceptionIsBubbling":false,"Assets":null,"Reportables":null,"Report":"Webster reads the contained text from the displayable text","Actor":"Webster","Started":"00:00:08.9858139"}],"Started":"00:00:02.3065969"}]}`;

describe('The main application component', () => {
    const reportLoader = getReportLoader();

    test('should render without faults when a sample report is provided', async () => {
        const report = await reportLoader.loadJson(sampleReportJson);
        render(h(App, {report: report}));
        const mainContent = screen.getByRole('main', {name: 'The main page content'});
        expect(mainContent).toBeInTheDocument();
    })

    test('should show the spinner if the report is null', async () => {
        render(h(App, {} as AppProps));
        const mainContent = screen.queryByRole('main', {name: 'The main page content'});
        expect(mainContent).not.toBeInTheDocument();
        const spinner = screen.queryByRole('status', {name: 'Spinner, indicating the report is still loading'});
        expect(spinner).toBeInTheDocument();
    })
})