/* ====================================================================
   VSM SCHOLARS - TRACKING IDs
   --------------------------------------------------------------------
   Paste the IDs between the quote marks below and save this file.
   That is all. The whole website picks them up on the next page load -
   nothing has to be rebuilt and nothing else has to be re-uploaded.

   ga4    Google Analytics 4 Measurement ID.
          Looks like:  G-XXXXXXXXXX
          Find it in Google Analytics > Admin > Data Streams > your
          stream > Measurement ID (top right).

   pixel  Meta (Facebook) Pixel ID.
          A long number, like:  123456789012345
          Find it in Meta Events Manager > Data Sources > your pixel.

   Leave a value empty and that tool simply does not load. Neither one
   loads until the visitor interacts with the page, so an empty file
   costs the site nothing.

   Keep the quote marks. Keep the commas. Example of a filled-in file:

       window.VSM_IDS = {
         ga4:   "G-ABCD123456",
         pixel: "123456789012345"
       };
   ==================================================================== */
window.VSM_IDS = {
  ga4:   "",
  pixel: ""
};
