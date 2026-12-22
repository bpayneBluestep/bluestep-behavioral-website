import { useTitle } from '../ui'
import { useNoIndex } from './slate/guide'
import { Faq, Flow, GuideLayout, NStep, NSteps, Note, Shot, Table, Tip, To, U, Who, type GuidePath, type TocGroup } from './help/kit'

// Client inventory area of the help center (/help/inventory). Unlisted: shared by link, never in the nav or
// footer, noindex. Screenshots are from the Summit Ridge Academy demo (configbehmodular).

const TOC: TocGroup[] = [
  { group: 'Getting around', items: [{ id: 'start', label: 'Where inventory lives' }] },
  {
    group: "A client's belongings",
    items: [
      { id: 'list', label: 'Read the inventory list' },
      { id: 'add', label: 'Add an item' },
      { id: 'edit', label: 'Change an item' },
      { id: 'remove', label: 'Remove an item' },
      { id: 'put-back', label: 'See removed items and put one back' },
      { id: 'delete', label: 'Delete a mistake' },
      { id: 'print', label: 'Print or export the list' },
    ],
  },
  { group: 'Everyone', items: [{ id: 'all', label: "Search every client's items" }] },
  {
    group: 'Setup',
    items: [
      { id: 'types', label: 'Item types' },
      { id: 'access', label: 'Give staff access' },
    ],
  },
  {
    group: 'Reference',
    items: [
      { id: 'who', label: 'Who can do what' },
      { id: 'faq', label: 'Common questions' },
    ],
  },
]

const PATHS: GuidePath[] = [
  {
    title: 'A client is arriving',
    links: [
      ['add', 'Add their belongings'],
      ['print', 'Print the list'],
    ],
  },
  {
    title: 'Something is leaving',
    links: [
      ['remove', 'Remove an item'],
      ['put-back', 'Put an item back'],
      ['all', "Find whose item it is"],
    ],
  },
  {
    title: 'I set things up',
    links: [
      ['access', 'Give staff access'],
      ['types', 'Item types'],
      ['who', 'Who can do what'],
    ],
  },
]

export default function InventoryGuide() {
  useTitle('Client inventory')
  useNoIndex()

  return (
    <GuideLayout
      kicker="BlueStep Client Records"
      title="Client inventory"
      intro={
        <>
          How to keep track of what each client brings, what goes home, and what goes missing. The screenshots come from a demo
          facility, Summit Ridge Academy. The orange numbers on each picture match the numbered steps beside it.
        </>
      }
      paths={PATHS}
      toc={TOC}
      imgFolder="inventory-guide"
      footer="BlueStep · screenshots from the Summit Ridge Academy demo facility."
    >
      <Flow
        id="start"
        eyebrow="Getting around"
        title="Where inventory lives"
        lede="Each client has their own inventory on their record. A separate report searches everyone's at once."
      >
        <Shot
          src="menu"
          w={900}
          h={368}
          alt="A client record with the Client Information menu open and Client Inventory at the bottom"
          caption="Client Information → Client Inventory on the client's record."
        />
        <NSteps>
          <NStep n={1}>
            Open the client's record and click <U>Client Information</U>.
          </NStep>
          <NStep n={2}>
            Click <U>Client Inventory</U>.
          </NStep>
        </NSteps>
        <p>
          To look across all your clients, use <To id="all">All Inventory</To> on the Reports page.
        </p>
        <Note title="Don't see it?">
          Your role needs Inventory access. See <To id="who">Who can do what</To>.
        </Note>
      </Flow>

      <Flow
        id="list"
        eyebrow="A client's belongings"
        title="Read the inventory list"
        lede="The list shows what the client has right now. Removed items stay out of sight until you ask for them."
        who={<Who roles={['Reader', 'Author', 'Editor']} />}
      >
        <Shot
          src="list"
          w={1178}
          h={566}
          alt="A client's inventory with the add form at the top and five items in the table"
          caption="Buttons you don't have access to don't appear, so your page may show fewer."
        />
        <NSteps>
          <NStep n={1}>
            The top row is where you <To id="add">add an item</To>.
          </NStep>
          <NStep n={2}>
            Type in <U>Search</U> to find an item.
          </NStep>
          <NStep n={3}>
            Pick a <U>Type</U> to see only that kind of item, like Shoes.
          </NStep>
          <NStep n={4}>
            Tick <U>Show removed items</U> to include what the client no longer has.
          </NStep>
          <NStep n={5}>
            Use <U>Edit</U>, <U>Remove</U> and <U>Delete</U> to work on one item.
          </NStep>
        </NSteps>
        <Tip title="Tip.">Click a column heading, like Date added, to sort by it.</Tip>
      </Flow>

      <Flow
        id="add"
        eyebrow="A client's belongings"
        title="Add an item"
        lede="Add belongings when a client arrives, and any time something new comes in."
        who={<Who roles={['Author', 'Editor']} />}
      >
        <Shot
          src="add"
          w={1170}
          h={136}
          alt="The add form filled in for three pairs of jeans"
          caption="Only the description is optional."
        />
        <NSteps>
          <NStep n={1}>
            Type the <U>Item</U>, like Jeans.
          </NStep>
          <NStep n={2}>
            Pick a <U>Type</U>. Your facility decides what's on this list.
          </NStep>
          <NStep n={3}>
            Set the <U>Quantity</U>.
          </NStep>
          <NStep n={4}>
            Add a <U>Description</U>: color, size, brand, or damage it arrived with.
          </NStep>
          <NStep n={5}>
            Check <U>Date added</U>. It starts on today. You can pick an earlier day, but not a future one.
          </NStep>
          <NStep n={6}>
            Click <U>Add item</U>, or press Enter. It's saved straight away, with your name as the person who added it.
          </NStep>
        </NSteps>
        <Tip title="Adding a whole suitcase?">
          The type and date stay filled in after each item. Do all the shirts, then all the socks, and you'll only type the parts
          that change.
        </Tip>
      </Flow>

      <Flow
        id="edit"
        eyebrow="A client's belongings"
        title="Change an item"
        lede="Fix a typo, a wrong count or a missing description."
        who={<Who roles={['Author', 'Editor']} />}
      >
        <Shot
          src="edit"
          w={1048}
          h={252}
          alt="The Edit item popup for running shoes"
          caption="Click Edit on the item's row to open this."
        />
        <NSteps>
          <NStep n={1}>Change what needs changing.</NStep>
          <NStep n={2}>
            Click <U>Save</U>.
          </NStep>
        </NSteps>
        <p>You can edit any item on the list, including ones another staff member added.</p>
        <Note title="Changed by someone else?">
          If a coworker changed the same item while you had it open, BlueStep shows you their version and doesn't save yours.
          Check it, make your change again, and save.
        </Note>
        <p>
          Don't lower the quantity because something left. <To id="remove">Remove</To> it instead, so there's a record of where
          it went.
        </p>
      </Flow>

      <Flow
        id="remove"
        eyebrow="A client's belongings"
        title="Remove an item"
        lede="Use Remove when the client no longer has something. It leaves the current list, and the record of it stays."
        who={<Who roles={['Author', 'Editor']} />}
      >
        <Shot
          src="remove"
          w={1048}
          h={252}
          alt="The Remove item popup, removing two of six T-shirts because they were sent home"
          caption="Click Remove on the item's row. Here, two of six T-shirts are going home."
        />
        <NSteps>
          <NStep n={1}>
            Set <U>How many</U> are leaving. It starts at all of them, and only shows when there's more than one.
          </NStep>
          <NStep n={2}>
            Pick a <U>Reason</U>: Sent home, Discarded, Lost or Other.
          </NStep>
          <NStep n={3}>
            Check <U>Date removed</U>.
          </NStep>
          <NStep n={4}>
            Add a <U>Note</U> if it helps, like who picked it up. If the reason is Other, the note is required.
          </NStep>
          <NStep n={5}>
            Click <U>Remove</U>.
          </NStep>
        </NSteps>
        <p>
          If you remove only some, the rest stay on the list. In this example the client still has four T-shirts, and the two that
          went home are kept as a removed item.
        </p>
      </Flow>

      <Flow
        id="put-back"
        eyebrow="A client's belongings"
        title="See removed items and put one back"
        lede="Removed items keep their reason, note, date and the name of the person who removed them."
        who={<Who roles={['Reader', 'Author', 'Editor']}>Putting an item back needs Author or Editor</Who>}
      >
        <Shot
          src="removed"
          w={1178}
          h={699}
          alt="The inventory list with removed items shown, including two T-shirts sent home"
          caption="With Show removed items ticked, three more columns appear: Removed, Date removed and Removed by."
        />
        <NSteps>
          <NStep n={1}>
            Tick <U>Show removed items</U>.
          </NStep>
          <NStep n={2}>
            If the item came back, click <U>Put back</U> on its row. It returns to the current list.
          </NStep>
        </NSteps>
        <p>
          If only part of an item was removed, the part you put back stays on its own row. It isn't added back to the original
          count.
        </p>
      </Flow>

      <Flow
        id="delete"
        eyebrow="A client's belongings"
        title="Delete a mistake"
        lede="Delete is only for items that should never have been on the list, like one added to the wrong client."
        who={<Who roles={['Editor']} />}
      >
        <Shot
          src="delete"
          w={1048}
          h={213}
          alt="The delete confirmation for a backpack"
          caption="BlueStep asks you to confirm first."
        />
        <NSteps>
          <NStep n={1}>
            Click <U>Delete</U> on the item's row, then <U>Delete item</U> to confirm.
          </NStep>
        </NSteps>
        <Note title="Delete can't be undone here.">
          The item and its history come off the inventory for good. If the client had it and now doesn't, use{' '}
          <To id="remove">Remove</To>.
        </Note>
      </Flow>

      <Flow
        id="print"
        eyebrow="A client's belongings"
        title="Print or export the list"
        lede="Handy at admission, at discharge, or when a family asks what the client has with them."
        who={<Who roles={['Reader', 'Author', 'Editor']} />}
      >
        <ul>
          <li>
            <b>Print:</b> click the <U>Print</U> button beside the Inventory heading. You get the client's current items and
            today's date, without BlueStep's menus. Removed items are left out.
          </li>
          <li>
            <b>Export to CSV:</b> downloads the list as a file you can open in Excel. It includes removed items if you've ticked
            Show removed items.
          </li>
        </ul>
        <p>Both follow your search and type filter. Clear them first if you want everything.</p>
      </Flow>

      <Flow
        id="all"
        eyebrow="Everyone"
        title="Search every client's items"
        lede="Found a green jacket in the laundry? All Inventory tells you whose it might be."
        who={<Who roles={['All Inventory report']} />}
      >
        <Shot
          src="reports"
          w={980}
          h={290}
          alt="The Reports page with the All Inventory card"
          caption="Click Reports in the top menu, then the All Inventory card."
        />
        <p>The report opens empty. Search, or pick a type, and the matching items appear.</p>
        <Shot
          src="all-results"
          w={733}
          h={350}
          narrow
          alt="All Inventory showing two jackets belonging to two clients"
          caption="Searching for jacket finds both, because their type is Coats & Jackets."
        />
        <NSteps>
          <NStep n={1}>
            Type at least two letters in <U>Search</U>. It looks at the client's name, the item, the type and the description. You
            can pick a <U>Type</U> as well, or on its own.
          </NStep>
          <NStep n={2}>
            Click a client's name to open their record.
          </NStep>
          <NStep n={3}>
            <U>Export to CSV</U> downloads what you found.
          </NStep>
          <NStep n={4}>
            <U>Print</U> prints what you found.
          </NStep>
        </NSteps>
        <Note title="What's included.">
          Only current clients and the items they have now. Removed items and discharged clients don't appear. A search shows up to
          500 items and tells you if there are more.
        </Note>
      </Flow>

      <Flow
        id="types"
        eyebrow="Setup"
        title="Item types"
        lede="Item types are the choices in the Type list, like Shirts, Shoes and Luggage. Each facility has its own."
        who={<Who roles={['BlueStep administrator']}>Needs Setup/Settings Access</Who>}
      >
        <p>
          <b>Starting from nothing?</b> If your facility has no types yet, open any client's inventory and click{' '}
          <U>Add the 20 starter types</U>. You can change them afterwards.
        </p>
        <Shot
          src="settings-card"
          w={992}
          h={154}
          alt="The bottom of the General tab in Settings, with the Inventory Item Types card"
          caption="Settings → General. Inventory Item Types is near the bottom."
        />
        <NSteps>
          <NStep n={1}>
            Click <U>Settings</U> in the top menu, then <U>Inventory Item Types</U> on the <U>General</U> tab.
          </NStep>
        </NSteps>
        <Shot
          src="types"
          w={1170}
          h={310}
          alt="The Setup: Inventory Item Types list with New Entry and edit buttons"
          caption="Your facility's item types."
        />
        <NSteps>
          <NStep n={1}>
            Click <U>New Entry</U> to add a type. Give it a <U>Type Name</U>, leave <U>Active</U> on Yes, and save.
          </NStep>
          <NStep n={2}>
            Click the pencil to change one. A new name shows on items already using that type.
          </NStep>
        </NSteps>
        <p>
          Types are listed in <U>Sort Order</U>, then by name. Leave Sort Order blank to keep them alphabetical.
        </p>
        <Note title="Retire a type, don't delete it.">
          Set <U>Active</U> to No. Staff can't pick it for new items, and items already using it keep it.
        </Note>
      </Flow>

      <Flow
        id="access"
        eyebrow="Setup"
        title="Give staff access"
        lede="Two settings on each staff role control inventory: one for clients' own lists, and one for the All Inventory report."
        who={<Who roles={['BlueStep administrator']}>Needs Manages Users or Setup/Settings Access</Who>}
      >
        <p>
          Go to <U>Settings → Users → Role Permissions</U> and click the pencil on a role.
        </p>
        <Shot
          src="role-inventory"
          w={860}
          h={170}
          narrow
          alt="The Inventory setting on a role, set to Author Access"
          caption="Inventory is in the Client Information section."
        />
        <Shot
          src="role-report"
          w={1160}
          h={160}
          alt="The Standard Reports checkboxes on a role, with All Inventory first"
          caption="All Inventory is under Standard Reports, in the Reports / Resources section."
        />
        <NSteps>
          <NStep n={1}>
            Set <U>Inventory</U> to No Access, Reader, Author or Editor.
          </NStep>
          <NStep n={2}>
            Tick <U>All Inventory</U> if this role should search every client's items. Then click <U>Save</U>.
          </NStep>
        </NSteps>
        <p>Everyone on that role gets the change when you save.</p>
      </Flow>

      <Flow id="who" eyebrow="Reference" title="Who can do what" lede="Each Inventory level includes everything in the one before it.">
        <Table head={['Task', 'What it needs']}>
          <tr>
            <th scope="row">See, print and export a client's inventory</th>
            <td>Inventory: Reader, Author or Editor</td>
          </tr>
          <tr>
            <th scope="row">Add, edit, remove and put back items</th>
            <td>Inventory: Author or Editor</td>
          </tr>
          <tr>
            <th scope="row">Delete an item</th>
            <td>Inventory: Editor</td>
          </tr>
          <tr>
            <th scope="row">Search every client's items</th>
            <td>All Inventory, under Standard Reports</td>
          </tr>
          <tr>
            <th scope="row">Change item types</th>
            <td>Setup/Settings Access</td>
          </tr>
        </Table>
        <p>
          Most direct care staff need <b>Author</b>. Keep <b>Editor</b> for the few people who should be able to erase an item
          completely.
        </p>
        <Note title="All Inventory shows every current client.">
          Anyone with the report sees all current clients' items, even without Inventory access on their records.
        </Note>
      </Flow>

      <Flow id="faq" eyebrow="Reference" title="Common questions">
        <div>
          <Faq q="Should I use Remove or Delete?">
            Remove, nearly always. It keeps a record of what happened to the item. Delete is for items added by mistake.
          </Faq>
          <Faq q="I don't see Edit, Remove or Delete.">
            Your access is Reader, so you can look but not change. If only Delete is missing, you have Author access. Ask your
            BlueStep administrator if you need more.
          </Faq>
          <Faq q="It says this facility has no item types yet.">
            An administrator needs to add them before anyone can add items, in Settings → General → Inventory Item Types.
          </Faq>
          <Faq q="What happens to the inventory when a client is discharged?">
            Nothing changes by itself. The list stays on their record. Remove items as they go home so it stays accurate. A
            discharged client no longer shows in All Inventory.
          </Faq>
          <Faq q="An item is missing from All Inventory.">
            It only shows current items for current clients. Check whether the item was removed or the client was discharged, then
            look on the client's own record.
          </Faq>
          <Faq q="Can I attach a photo of an item?">
            Not on the inventory list. Use the description for color, size and condition.
          </Faq>
        </div>
      </Flow>
    </GuideLayout>
  )
}
