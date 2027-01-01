namespace CSF.Screenplay.JsonToHtmlReport
{
    /// <summary>
    /// A validator for instances of <see cref="ReportConverterOptions"/>.
    /// </summary>
    public static class ReportConverterOptionsValidator
    {
        /// <summary>
        /// Gets a value indicating whether the specified report converter options are valid.
        /// </summary>
        /// <remarks>
        /// This validation logic is a minimal sanity-check that the options appear sane to proceed with conversion.
        /// A <see langword="true"/> response from this method does not guarantee success.  However, a <see langword="false"/>
        /// response would guarantee failure.
        /// </remarks>
        /// <param name="options">The options to validate</param>
        /// <returns>A value indicating whether the specified options are valid</returns>
        public static bool IsValid(ReportConverterOptions options)
        {
            if(options == null) return false;

            if(string.IsNullOrWhiteSpace(options.ReportPath)) return false;
            if(options.EmbeddedFileSizeThresholdKb < 0) return false;

            return true;
        }
    }
}