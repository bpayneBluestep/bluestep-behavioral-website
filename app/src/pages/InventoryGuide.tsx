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
      { id: 'blueiq', label: 'Add items with BlueIQ' },
      { id: 'photos', label: 'Add or see a photo' },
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
      ['blueiq', 'Add them from photos with BlueIQ'],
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
          w={1186}
          h={563}
          alt="A client's inventory with the add form at the top and five items in the table"
          caption="Buttons you don't have access to don't appear, so your page may show fewer."
        />
        <NSteps>
          <NStep n={1}>
            The top row is where you <To id="add">add an item</To>.
          </NStep>
          <NStep n={2}>
            Pick a type to see only that kind of item, like Shoes.
          </NStep>
          <NStep n={3}>
            Tick <U>Show removed items</U> to include what the client no longer has.
          </NStep>
          <NStep n={4}>
            Type in <U>Search</U> to find an item.
          </NStep>
          <NStep n={5}>
            Work on one item with its icons. From left to right: see its photo, <To id="edit">edit</To> (pencil),{' '}
            <To id="remove">remove</To> (circle with a line) and <To id="delete">delete</To> (trash can). Hold your mouse over an
            icon to see its name.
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
          w={1186}
          h={141}
          alt="The add form filled in for three pairs of jeans"
          caption="The description and photo are optional."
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
            Add a <To id="photos">photo</To> if you have one. Click <U>Add photo</U>, or drag it onto the box.
          </NStep>
          <NStep n={7}>
            Click <U>Add item</U>, or press Enter. It's saved straight away, with your name as the person who added it.
          </NStep>
        </NSteps>
        <p>
          Have a lot to add? <To id="blueiq">BlueIQ can do it from photos</To>.
        </p>
        <Tip title="Adding a whole suitcase?">
          The type and date stay filled in after each item. Do all the shirts, then all the socks, and you'll only type the parts
          that change.
        </Tip>
      </Flow>

      <Flow
        id="blueiq"
        eyebrow="A client's belongings"
        title="Add items with BlueIQ"
        lede="Take a photo of each belonging and let BlueIQ write the list. It names each item, describes it and picks its type."
        who={<Who roles={['Author', 'Editor']}>Also needs BlueIQ Inventory set to Yes</Who>}
      >
        <Shot
          src="blueiq-button"
          w={1186}
          h={84}
          alt="The Add inventory with BlueIQ button beside Print"
          caption="The button is at the top of the client's inventory, beside Print."
        />
        <NSteps>
          <NStep n={1}>
            Click <U>Add inventory with BlueIQ</U>.
          </NStep>
        </NSteps>
        <Shot
          src="blueiq-photos"
          w={1048}
          h={455}
          alt="Six photos ready to add, with the drop area above them"
          caption="Up to 20 photos at a time. Click the X on a photo to take it off."
        />
        <NSteps>
          <NStep n={2}>
            Drag your photos anywhere on the screen, or click the box to choose them. Put one item in each photo.
          </NStep>
          <NStep n={3}>
            Click <U>Add items</U>. Twenty photos take about half a minute.
          </NStep>
        </NSteps>
        <Shot
          src="blueiq-done"
          w={1048}
          h={378}
          alt="Six items added, each with the name and type BlueIQ gave it"
          caption="Each photo is now an item on the list, with its photo attached."
        />
        <NSteps>
          <NStep n={4}>Check the names and types.</NStep>
          <NStep n={5}>
            Click <U>Done</U>. To fix anything, <To id="edit">change the item</To> like any other.
          </NStep>
        </NSteps>
        <Note title="Always check BlueIQ's work.">
          It can get a name, count or type wrong. If it can't tell what something is, it adds it as “Unidentified item” so you can
          name it.
        </Note>
        <Tip title="Can I keep working?">
          Yes. You can close the box while BlueIQ works, but stay on the client's inventory page until it's finished.
        </Tip>
        <p>
          Photos use your facility's BlueIQ credits and show on the BlueIQ Usage report as BlueIQ Inventory.
        </p>
      </Flow>

      <Flow
        id="photos"
        eyebrow="A client's belongings"
        title="Add or see a photo"
        lede="Any item can have one photo. It opens only when you ask for it, so the list stays quick."
        who={<Who roles={['Reader', 'Author', 'Editor']}>Adding a photo needs Author or Editor</Who>}
      >
        <Shot
          src="photo"
          w={1048}
          h={626}
          alt="The photo of a pair of wool socks, opened from the list"
          caption="Click the blue picture icon on an item to open its photo."
        />
        <ul>
          <li>
            <b>See a photo:</b> click the picture icon on the item's row. A gray icon means there's no photo.
          </li>
          <li>
            <b>Add one to a new item:</b> drag the photo onto the add box, or click <U>Add photo</U>, before you click Add item.
          </li>
          <li>
            <b>Add one later:</b> click the pencil on the item, then <U>Add photo</U>, and save. If it already has one,{' '}
            <U>Replace</U> swaps it and the X takes it off.
          </li>
        </ul>
        <Note title="iPhone photos.">
          Some computers can't open iPhone photos saved as HEIC. Add them from the phone, or save them as JPG first.
        </Note>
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
          h={291}
          alt="The Edit item popup for running shoes"
          caption="Click the pencil on the item's row to open this."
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
          h={247}
          alt="The Remove item popup, removing two of six T-shirts because they were sent home"
          caption="Click the circle with a line on the item's row. Here, two of six T-shirts are going home."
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
          w={1186}
          h={675}
          alt="The inventory list with removed items shown, including two T-shirts sent home"
          caption="With Show removed items ticked, three more columns appear: Removed, Date removed and Removed by."
        />
        <NSteps>
          <NStep n={1}>
            Tick <U>Show removed items</U>.
          </NStep>
          <NStep n={2}>
            If the item came back, click the curved arrow, <U>Put back</U>, on its row. It returns to the current list.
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
            Click the trash can on the item's row, then <U>Delete item</U> to confirm.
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
          w={1186}
          h={385}
          narrow
          alt="All Inventory showing three coats and jackets belonging to three clients"
          caption="Searching for jacket finds all three, because their type is Coats & Jackets."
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
        <p>A blue picture icon at the end of a row means the item has a photo. Click it to check it's the right one.</p>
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
        lede="Three settings on each staff role control inventory: clients' own lists, adding items with BlueIQ, and the All Inventory report."
        who={<Who roles={['BlueStep administrator']}>Needs Manages Users or Setup/Settings Access</Who>}
      >
        <p>
          Go to <U>Settings → Users → Role Permissions</U> and click the pencil on a role.
        </p>
        <Shot
          src="role-inventory"
          w={860}
          h={128}
          narrow
          alt="The Inventory setting on a role, set to Author Access"
          caption="Inventory is in the Client Information section."
        />
        <Shot
          src="role-blueiq"
          w={860}
          h={128}
          narrow
          alt="The BlueIQ Inventory setting on a role, set to Yes"
          caption="BlueIQ Inventory is in the BlueIQ section."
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
            Set <U>BlueIQ Inventory</U> to Yes if this role should add items from photos. It starts on No, and only works with
            Author or Editor in step 1.
          </NStep>
          <NStep n={3}>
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
            <th scope="row">Add items with BlueIQ</th>
            <td>Inventory: Author or Editor, and BlueIQ Inventory: Yes</td>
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
          <Faq q="I don't see the edit, remove or delete icons.">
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
            Yes, one for each item. See <To id="photos">Add or see a photo</To>.
          </Faq>
          <Faq q="I don't see Add inventory with BlueIQ.">
            Your role needs BlueIQ Inventory set to Yes, and Author or Editor access to Inventory. It also stays hidden until your
            facility has item types.
          </Faq>
          <Faq q="BlueIQ says I've reached a limit.">
            Your facility or your role has used its BlueIQ credits for now. You can still add items by hand. Ask your BlueStep
            administrator about the limit.
          </Faq>
        </div>
      </Flow>
    </GuideLayout>
  )
}
