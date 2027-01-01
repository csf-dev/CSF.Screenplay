using System;

namespace CSF.Screenplay.JsonToHtmlReport
{
    /// <summary>
    /// Thrown when the report JSON is invalid.
    /// </summary>
    public class InvalidReportException : Exception
    {
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public InvalidReportException() { }
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public InvalidReportException(string message) : base(message) { }
        /// <summary>
        /// Initialises an instance of this exception.
        /// </summary>
        public InvalidReportException(string message, Exception inner) : base(message, inner) { }
    }
}