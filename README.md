# Honeywell coding challenge: Incident Table

## Instructions
To run the project ensure you have node installed (I used 22.12.0) and run `npm i` then `npm run dev`

To run/deploy the project as production ready code run `npm run build` and serve the output folder (`/dist`) as a static page through something like nginx - or to preview the production build use `npm run preview`

## Timings
I'm on holidays in New Zealand while completing this challenge, so I only have limited time to work on this with interruptions. (Doesn't feel like my best work)

Total Time: 3hrs 55mins (+ 55mins documentation writing)
Tried to document this time as close as possible, but there were some interruptions throughout, so these are a close estimate. Also note all specific times are in NZ timezone as that was the local time when completing the challenge

Saturday Nov 7th
2:30pm - 3:00pm (30mins)
- Opened project spec and read through requirements for the first time.
- Don't expect to do much coding now as I only have 30mins downtime, prepare workspace with React/vite and rearrange file structure to suit
- Made some initial notes on the requirements and my intended approach

Monday Nov 9th
9am - 9:45am (45mins)
- Set up window size hook and started mapping out ResponsiveTable format

10:30am - 12pm (1hr30)
- Further implemented ResponsiveTable data format
- Created initial IncidentsTable component
- Got stuck trying to deal with js_rem file format parsing issues... turns out most of the issues were just with vscode not accepting it even though functionally it could be read fine - a non issue for an actual API so I'm ignoring

1:10pm - 3:20pm (1hr10)
- Collect data from API stub into Incidents data object to be rendered by table
- Built main table component base and hook up to data
- Style table components to look like supplied screenshots in spec
- Rejig sorting to be handled by responsive table (and do a little extension on the task to sort on click) - normally these would be handled by the component library table so I wanted to match this a little closer so IncidentsTable isn't doing any of the sorting on its side

3:20pm - 4:15pm (55mins)
- General cleanup and documentation writing

## Task Notes
I have completed the task using React with no other component libraries to be as "pure" as possible. I don't have anything against them but I was worried this would be a bit too easy of a plug and play challenge if I just went about getting pre-made table components etc.
As well as being production ready I approached this in the mindset of modularisation so the code is spread amongst a few different components (though I will admit I got a little lazy by leaving the row components in ResponsiveTable) - see below for a breakdown of components created.

I also gave myself a slight extra challenge extension by making the columns sortable on click. I wanted to give ResponsiveTable responsibility for the sorting of its rows rather than leaving that in IncidentsTable where I initially had it and felt like clickable sorting headers would be a fun little addition to the task. The default sort is still laid out as required by the task spec.

### Components
- ResponsiveTable
  - A customisable table which is designed to be responsive to window size changes and display a list as needed. Header and data formats are to be passed in and configurable, so this table could be used to display a bunch of different data not just Incidents
- IncidentsTable
  - Responsible for the data collection and header building to be passed down to ResponsiveTable - this acts as an Incident specific extension to ResponsiveTable and ensures all incident specific logic doesn't get passed down
- PriorityIcon
  - Simple component for displaying icon based on the priority - also shows/hides the priority label based on screen size
- hooks/WindowSize
  - common hook/context object to watch changes to the window size and trigger changes in responsive table. Uses context to be performant when needed all across a page

### Task clarifications/differences
Just want to note a couple of decisions I had to make about the task spec in case these are not quite correct.

- Priority icon/label: the spec technically asks for these both to be included in different columns in the table, for cleanliness I decided to include them in the same column (and hide the label in mobile view). Also given that the label is visible as well, unlike the screenshots this column does have a "Priority" header
- ID column was visible in the screenshots but not requested in the spec so I've left it out - though this can be added back in incredibly easy by uncommenting IncidentsTable:62
- ASC and DESC labels in the headers are part of the additional sorting task, I'm aware these aren't specifically required by the task

Interesting Note (maybe intentional): 
incidentsLookup->'airport/t2' in the provided file is not technically correct as a mocked response, only includes "Theft" incident and not the "Fire" incident
