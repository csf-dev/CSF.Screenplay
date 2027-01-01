using System;
using System.IO;
using System.Reflection;
using System.Threading.Tasks;

namespace CSF.Screenplay.JsonToHtmlReport
{
    /// <summary>
    /// A utility class which provides the usage statement for assisting users on the command line.
    /// </summary>
    public static class UsageStatement
    {
        /// <summary>
        /// Gets the string usage statement, to teach users how to use this app.
        /// </summary>
        /// <returns>A string usage statement</returns>
        /// <exception cref="InvalidOperationException">If the usage statement embedded resource is not found</exception>
        public static async Task<string> GetUsageStatement()
        {
            using (var stream = Assembly.GetExecutingAssembly().GetManifestResourceStream("UsageStatement.txt"))
            {
                if(stream is null)
                    throw new InvalidOperationException("The embedded usage statement could not be found; this indicates a serious build error.");
                
                using (var reader = new StreamReader(stream))
                {
                    return await reader.ReadToEndAsync().ConfigureAwait(false);
                }
            }
        }
    }
}