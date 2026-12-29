using static CSF.Screenplay.Selenium.PerformableBuilder;

namespace CSF.Screenplay.Tasks;

public class GetTheCountOfDisplayedItems : IPerformableWithResult<int>, ICanReport
{
    public ReportFragment GetReportFragment(Actor actor, IFormatsReportFragment formatter)
        => formatter.Format("{Actor} gets the count of displayed todo items", actor);

    public async ValueTask<int> PerformAsAsync(ICanPerform actor, CancellationToken cancellationToken = default)
    {
        // Delay to wait for the page to stabilise
        await Task.Delay(100, cancellationToken);
        var displayedTodos = await actor.PerformAsync(FindElementsOnThePage().WhichMatch(TodoApp.DisplayedTodos), cancellationToken);
        return displayedTodos.Count;
    }
}
