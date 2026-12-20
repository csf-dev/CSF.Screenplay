
using System;

namespace CSF.Screenplay
{
    /// <summary>
    /// An attribute which marks a performable such that it is hidden by default included in a Screenplay report.
    /// </summary>
    /// <remarks>
    /// <para>
    /// When presenting an <see cref="IPerformance"/> report in a human-readable manner, every <xref href="PerformableGlossaryItem?text=performable"/>
    /// item is displayed in that report.  Occasionally, a performable item could be low-value and serves essentially as boilerplate which would
    /// be unwanted noise if included in the human-readable report.
    /// </para>
    /// <para>
    /// Use this attribute when appropriate, to mark a performable type as being this kind of low-value item which should be hidden by default
    /// when viewing reports.  Performable types are those which derive from any of:
    /// </para>
    /// <list type="bullet">
    /// <item><description><see cref="IPerformable"/></description></item>
    /// <item><description><see cref="IPerformableWithResult"/></description></item>
    /// <item><description><see cref="IPerformableWithResult{TResult}"/></description></item>
    /// </list>
    /// <para>
    /// Beware of over-use of this attribute.  Only associate with performables which you do not expect any reader of the report to want to read.
    /// Most interactive report-readers, including the HTML report viewer in <c>CSF.Screenplay.JsonToHtmlReport</c>, provide a way to toggle between
    /// showing and hiding performables which are marked with this attribute.
    /// </para>
    /// <para>
    /// It is down to the implementation of the consumer of the JSON report to determine precisely what to do with hidden performables.
    /// Hiding a performable in the report does not omit it, it instead marks it as hidden, so that a report-viewing application may treat it differently.
    /// For example, the interactive HTML report viewer created by <c>CSF.Screenplay.JsonToHtmlReport</c> will hide the performable report and all
    /// its children (if it has any).  A toggle will allow the user to reveal these hidden reportables if they wish to see them.
    /// </para>
    /// </remarks>
    [AttributeUsage(AttributeTargets.Class, AllowMultiple = false, Inherited = true)]
    public class HideInReportsAttribute : Attribute {}
}