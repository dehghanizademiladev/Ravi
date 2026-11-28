import LablePage from "../../../../ui/dashboard/LablePage"
import Table from "../../../../common/table/Index"
import TableToolbar from "../../../../common/table/TableToolbar"
import TableHead from "../../../../common/table/TableHead"
import TableBody from "../../../../common/table/TableBody"
import TableRow from "../../../../common/table/Tablerow"
import TableCell from "../../../../common/table/TableCell"
function ModeratorProductsTable() {
  return (
    <div className="w-full ">
      <LablePage className="mt-3">مدیریت کتاب های فروشگاه</LablePage>
        <Table className="mt-3 bg-[#fefbf5]">
            <TableToolbar>
              تمامی کتاب ها
            </TableToolbar>

            <TableHead>
              <TableRow>
                <TableCell>شناسه</TableCell>
                <TableCell>عنوان</TableCell>
                <TableCell>مبلغ</TableCell>
                <TableCell>وضعیت</TableCell>
              </TableRow>

            </TableHead>

            <TableBody>
                
            </TableBody>
        </Table>
    </div>
  )
}

export default ModeratorProductsTable