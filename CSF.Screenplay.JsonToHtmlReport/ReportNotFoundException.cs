using System;

namespace CSF.Screenplay.JsonToHtmlReport
{
    /// <summary>
    /// Thrown when the report file cannot be found.
    /// </summary>
    public class ReportNotFoundException : Exception
    {
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public ReportNotFoundException() { }
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public ReportNotFoundException(string message) : base(message) { }
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public ReportNotFoundException(string message, Exception inner) : base(message, inner) { }
    }
}